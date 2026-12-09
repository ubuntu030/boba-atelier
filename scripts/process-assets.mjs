import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('raw-assets');
const OUT_DIR = path.resolve('public/images');

fs.mkdirSync(OUT_DIR, { recursive: true });

/**
 * Edge-connected flood fill with 3x3 dilated Sobel gradient barrier
 * and smooth local gradient following so studio background vignettes
 * are cleanly removed while dark pearls & lids remain 100% intact.
 */
async function cutoutBuffer(inputPath, options = {}) {
  const {
    distHard = 11,
    distSoft = 24,
    gradStop = 15,
    maxStep = 9,
  } = options;

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  const sampleCorner = (cx, cy) => {
    let r = 0, g = 0, b = 0, count = 0;
    for (let dy = 0; dy < 8; dy++) {
      for (let dx = 0; dx < 8; dx++) {
        const x = Math.min(width - 1, Math.max(0, cx + dx));
        const y = Math.min(height - 1, Math.max(0, cy + dy));
        const idx = (y * width + x) * channels;
        r += data[idx];
        g += data[idx + 1];
        b += data[idx + 2];
        count++;
      }
    }
    return [r / count, g / count, b / count];
  };

  const corners = [
    sampleCorner(2, 2),
    sampleCorner(width - 10, 2),
    sampleCorner(2, height - 10),
    sampleCorner(width - 10, height - 10),
  ];
  const bgR = corners.reduce((s, c) => s + c[0], 0) / 4;
  const bgG = corners.reduce((s, c) => s + c[1], 0) / 4;
  const bgB = corners.reduce((s, c) => s + c[2], 0) / 4;

  const luma = new Float32Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const idx = i * channels;
    luma[i] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
  }

  const grad = new Float32Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const gx =
        -luma[i - width - 1] + luma[i - width + 1] +
        -2 * luma[i - 1] + 2 * luma[i + 1] +
        -luma[i + width - 1] + luma[i + width + 1];
      const gy =
        -luma[i - width - 1] - 2 * luma[i - width] - luma[i - width + 1] +
        luma[i + width - 1] + 2 * luma[i + width] + luma[i + width + 1];
      grad[i] = Math.sqrt(gx * gx + gy * gy) * 0.25;
    }
  }

  // Dilate gradient 1px so tiny gaps in rim lighting cannot leak into pearls/lids
  const gradDilated = new Float32Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let m = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const v = grad[(y + dy) * width + (x + dx)];
          if (v > m) m = v;
        }
      }
      gradDilated[y * width + x] = m;
    }
  }

  const colorDist = (idx) => {
    const dr = data[idx] - bgR;
    const dg = data[idx + 1] - bgG;
    const db = data[idx + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const pairDist = (idxA, idxB) => {
    const dr = data[idxA] - data[idxB];
    const dg = data[idxA + 1] - data[idxB + 1];
    const db = data[idxA + 2] - data[idxB + 2];
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  // Seed smooth studio background regions from borders AND large flat dark interior pockets
  const trySeed = (x, y, maxDist) => {
    const pos = y * width + x;
    if (visited[pos]) return;
    if (colorDist(pos * channels) <= maxDist && gradDilated[pos] <= gradStop) {
      visited[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < width; x++) {
    trySeed(x, 0, distSoft);
    trySeed(x, height - 1, distSoft);
  }
  for (let y = 1; y < height - 1; y++) {
    trySeed(0, y, distSoft);
    trySeed(width - 1, y, distSoft);
  }

  // Optional interior seed coordinates (normalized 0..1) for enclosed pockets
  if (Array.isArray(options.extraSeeds)) {
    for (const [sx, sy] of options.extraSeeds) {
      const px = Math.min(width - 2, Math.max(1, Math.round(sx * width)));
      const py = Math.min(height - 2, Math.max(1, Math.round(sy * height)));
      trySeed(px, py, distSoft);
    }
  }

  const tryNeighbor = (fromPos, nx, ny) => {
    const nPos = ny * width + nx;
    if (visited[nPos]) return;
    const d = colorDist(nPos * channels);
    const step = pairDist(fromPos * channels, nPos * channels);
    if (d <= distSoft && step <= maxStep && gradDilated[nPos] <= gradStop) {
      visited[nPos] = 1;
      queue[tail++] = nPos;
    }
  };

  while (head < tail) {
    const pos = queue[head++];
    const x = pos % width;
    const y = (pos - x) / width;
    const idx = pos * channels;
    const d = colorDist(idx);

    if (d <= distHard) {
      data[idx + 3] = 0;
    } else {
      const t = Math.min(1, Math.max(0, (d - distHard) / (distSoft - distHard)));
      data[idx + 3] = Math.round(t * t * 255);
    }

    if (x > 0) tryNeighbor(pos, x - 1, y);
    if (x < width - 1) tryNeighbor(pos, x + 1, y);
    if (y > 0) tryNeighbor(pos, x, y - 1);
    if (y < height - 1) tryNeighbor(pos, x, y + 1);
  }

  // Soften 2px outer rim around background boundary to avoid stair-stepping
  const alphaCopy = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    alphaCopy[i] = data[i * channels + 3];
  }
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const pos = y * width + x;
      if (alphaCopy[pos] > 180) {
        const hasZero =
          alphaCopy[pos - 1] === 0 ||
          alphaCopy[pos + 1] === 0 ||
          alphaCopy[pos - width] === 0 ||
          alphaCopy[pos + width] === 0;
        if (hasZero) {
          data[pos * channels + 3] = Math.min(data[pos * channels + 3], 130);
        }
      }
    }
  }

  return { data, width, height, channels, bgR, bgG, bgB };
}

async function processSingle(srcFile, outFile, maxWidth, opts = {}) {
  const srcPath = path.join(RAW_DIR, srcFile);
  if (!fs.existsSync(srcPath)) {
    console.warn(`Missing raw asset: ${srcFile}`);
    return;
  }
  const { data, width, height, channels, bgR, bgG, bgB } = await cutoutBuffer(srcPath, opts);
  const trimmedBuf = await sharp(data, { raw: { width, height, channels } })
    .trim({ threshold: 4 })
    .png()
    .toBuffer();

  await sharp(trimmedBuf)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 95 })
    .toFile(path.join(OUT_DIR, outFile));
  console.log(`Processed -> ${outFile} (${width}x${height}, bg ${bgR.toFixed(0)},${bgG.toFixed(0)},${bgB.toFixed(0)})`);
}

async function splitGridInMemory(srcFile, prefix, cols, rows, maxSize, opts = {}) {
  const srcPath = path.join(RAW_DIR, srcFile);
  if (!fs.existsSync(srcPath)) return;
  const { data, width, height, channels } = await cutoutBuffer(srcPath, opts);

  const cellW = Math.floor(width / cols);
  const cellH = Math.floor(height / rows);

  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      count++;
      const outName = `${prefix}-${count}.webp`;
      const cellBuf = await sharp(data, { raw: { width, height, channels } })
        .extract({
          left: c * cellW,
          top: r * cellH,
          width: cellW,
          height: cellH,
        })
        .png()
        .toBuffer();

      await sharp(cellBuf)
        .trim({ threshold: 4 })
        .resize({ width: maxSize, height: maxSize, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 92, alphaQuality: 95 })
        .toFile(path.join(OUT_DIR, outName));
      console.log(`Split -> ${outName}`);
    }
  }
}

async function main() {
  // Hero has gentle radial studio halo + 2 enclosed background pockets (under lid & between cups)
  await processSingle('hero-splash-cups.jpg', 'hero-splash-cups.webp', 1100, {
    distHard: 26,
    distSoft: 54,
    gradStop: 12,
    maxStep: 6,
    extraSeeds: [
      [0.30, 0.30], // between popping lid and splash
      [0.57, 0.38], // between front splash and back cup
      [0.57, 0.72], // lower triangle between the two cups
    ],
  });
  await processSingle('cup-signature-atelier.jpg', 'cup-signature-atelier.webp', 800, {
    distHard: 11,
    distSoft: 20,
    gradStop: 10,
    maxStep: 6,
  });
  await processSingle('wooden-ladle-pearls.jpg', 'wooden-ladle-pearls.webp', 960, {
    distHard: 10,
    distSoft: 18,
    gradStop: 10,
    maxStep: 6,
  });
  for (const name of [
    'drink-brown-sugar',
    'drink-tieguanyin-cheese',
    'drink-matcha-boba',
    'drink-taro-milk',
    'drink-ruby-black',
    'drink-oolong-foam',
  ]) {
    await processSingle(`${name}.jpg`, `${name}.webp`, 680, {
      distHard: 10,
      distSoft: 18,
      gradStop: 9,
      maxStep: 6,
    });
  }

  await splitGridInMemory('floating-pearls-cluster.jpg', 'pearl', 3, 2, 220, {
    distHard: 11,
    distSoft: 20,
    gradStop: 12,
    maxStep: 8,
  });
  await splitGridInMemory('floating-tea-leaves.jpg', 'leaf', 2, 2, 260, {
    distHard: 11,
    distSoft: 20,
    gradStop: 14,
    maxStep: 8,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
