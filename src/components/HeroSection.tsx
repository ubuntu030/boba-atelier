import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Leaf, Sparkles } from 'lucide-react';
import { asset } from '../utils/asset';

interface HeroSectionProps {
  onExploreTop: () => void;
  onOrderFeatured: () => void;
}

export function HeroSection({ onExploreTop, onOrderFeatured }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-x-clip pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[92vh] lg:pt-36 lg:pb-20"
    >
      {/* Ambient radial amber halo behind hero cups */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-8%] h-[420px] w-[420px] rounded-full bg-[#D8A878]/15 blur-[110px] lg:h-[580px] lg:w-[580px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Copy & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 lg:col-span-6"
        >
          <div className="glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-[#D8A878] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#E59A46]" />
            <span>Taipei Artisan Brown Sugar Boba Atelier</span>
          </div>

          <h1 className="font-serif-tc text-4xl leading-[1.22] font-bold tracking-tight text-[#D8A878] sm:text-5xl lg:text-[3.45rem] lg:leading-[1.18]">
            每一口啜飲，
            <br />
            都是琥珀與茶韻的
            <br />
            <span className="text-[#F5E9DC]">極致邂逅</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C2AB96] sm:text-lg">
            於琥珀堂，珍奶不只是手搖飲品，而是一場慢火熬煮與單品茶葉的工藝展演。
            每日銅鍋現炒古法黑糖蜜，包覆溫熱彈牙大波霸，融合台灣契作高山茶湯，
            邀請你踏入深焙琥珀的味覺旅程。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreTop}
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#4D7F7B] px-7 text-sm font-semibold tracking-wider text-white shadow-[0_14px_30px_rgba(77,127,123,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5D9490]"
            >
              <span>探索人氣珍奶</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onOrderFeatured}
              className="glass-pill inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium tracking-wide text-[#F5E9DC] transition-all duration-200 hover:border-[#D8A878]/45 hover:bg-[#D8A878]/12"
            >
              客製我的一杯
            </button>
          </div>

          {/* Craft Highlights */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#D8A878]/15 pt-6">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#D8A878]">
                <Flame className="h-4 w-4 text-[#E59A46]" />
                <span>3 小時慢炒</span>
              </div>
              <p className="mt-1 text-xs text-[#C2AB96]">每日銅鍋古法黑糖</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#D8A878]">
                <Leaf className="h-4 w-4 text-[#6EA89E]" />
                <span>100% 單品原葉</span>
              </div>
              <p className="mt-1 text-xs text-[#C2AB96]">台灣契作高山現萃</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-display text-lg font-bold text-[#F5E9DC]">
                4.9 <span className="text-xs font-normal text-[#E59A46]">★</span>
              </div>
              <p className="mt-0.5 text-xs text-[#C2AB96]">茶客一致評選滿意</p>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Dynamic Splash Visual with 3D Pointer Parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-center lg:col-span-6"
        >
          <div className="relative flex w-full max-w-[540px] items-center justify-center">
            {/* Soft radial rim light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#A16207]/25 via-[#D8A878]/18 to-transparent blur-3xl"
            />

            {/* Main splash cup duo */}
            <div
              className="animate-float-slow relative z-10 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -12}px, 0) rotate(${pointer.x * 1.6}deg)`,
              }}
            >
              <img
                src={asset('images/hero-splash-cups.webp')}
                alt="琥珀堂招牌飛濺黑糖珍珠奶茶雙杯組"
                className="cup-glow mx-auto h-auto w-full max-w-[490px] select-none object-contain"
              />
            </div>

            {/* Foreground floating parallax pearls & leaves */}
            <img
              src={asset('images/pearl-1.webp')}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-10 left-2 z-20 h-14 w-14 object-contain opacity-90 drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out sm:h-16 sm:w-16"
              style={{
                transform: `translate3d(${pointer.x * 24}px, ${pointer.y * 20}px, 0)`,
              }}
            />

            <img
              src={asset('images/pearl-2.webp')}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-2 bottom-16 z-20 h-16 w-16 object-contain blur-[0.6px] drop-shadow-[0_16px_22px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out sm:h-20 sm:w-20"
              style={{
                transform: `translate3d(${pointer.x * 30}px, ${pointer.y * 26}px, 0)`,
              }}
            />

            <img
              src={asset('images/leaf-1.webp')}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-10 z-20 h-16 w-16 rotate-12 object-contain opacity-85 drop-shadow-[0_12px_16px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * 18}px, ${pointer.y * 16}px, 0) rotate(12deg)`,
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
