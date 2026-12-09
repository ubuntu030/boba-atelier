import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asset } from '../utils/asset';

gsap.registerPlugin(ScrollTrigger);

interface CraftStorySectionProps {
  onOrderSignature: () => void;
}

const CRAFT_ITEMS = [
  {
    num: '1',
    title: '契作高山原葉現萃',
    body: '我們對品質的講究從產地茶園開始。嚴選海拔 1,300 公尺以上契作烏龍與紅玉原葉，分溫高壓現萃每一滴茶湯，讓你在入口瞬間感受山嵐般的回甘層次。',
    position: 'left-top',
  },
  {
    num: '2',
    title: '古法手炒琥珀黑糖',
    body: '每日清晨以銅鍋小火慢炒三小時以上，將台灣二砂糖與沖繩黑糖熬至琥珀焦香濃郁，現煮波霸趁熱拌入蜜漬鎖香，造就外層融化、內芯 Q 彈的迷人嚼勁。',
    position: 'left-bottom',
  },
  {
    num: '3',
    title: '專屬客製黃金比例',
    body: '每位茶客皆有偏愛的茶感與甜韻。我們為每一款茶底精算冰量與糖蜜張力，無論偏愛重焙濃茶或厚實牛乳，皆能調校出專屬你的難忘滋味。',
    position: 'right-top',
  },
  {
    num: '4',
    title: '職人手作溫度與空間',
    body: '琥珀堂是一處為生活放慢節奏的品茗空間。專業製茶師在溫潤木質吧台前細膩掛壁、封杯，讓每一杯手搖都成為值得細品的小小儀式。',
    position: 'right-bottom',
  },
] as const;

export function CraftStorySection({ onOrderSignature }: CraftStorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: short pin of central stage + progressive reveal of 4 craft pillars
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'center center',
            end: '+=105%',
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
          },
        });

        tl.from('.craft-quad-0', { opacity: 0, x: -36, duration: 0.45 })
          .from('.craft-quad-1', { opacity: 0, x: -36, duration: 0.45 }, '-=0.15')
          .from('.craft-quad-2', { opacity: 0, x: 36, duration: 0.45 }, '-=0.25')
          .from('.craft-quad-3', { opacity: 0, x: 36, duration: 0.45 }, '-=0.15')
          .to(
            '.craft-center-cup',
            { y: -14, scale: 1.03, duration: 0.8 },
            0
          )
          .to(
            '.craft-orbit-pearl',
            { y: -42, rotation: 22, duration: 1 },
            0
          );
      });

      // Mobile / tablet fallback: simple stagger reveal without pinning
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.craft-quad-card', {
          opacity: 0,
          y: 26,
          duration: 0.65,
          stagger: 0.12,
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="craft-story"
      ref={sectionRef}
      className="relative overflow-x-clip py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center lg:mb-12">
          <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#D8A878] uppercase">
            Craftsmanship
          </p>
          <h2 className="mt-2 font-serif-tc text-3xl font-bold text-[#F5E9DC] sm:text-4xl">
            琥珀堂 <span className="text-[#D8A878]">BOBA ATELIER</span> 是什麼？
          </h2>
        </div>

        {/* 4 Quadrants + Center Signature Cup Stage */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6 lg:py-8"
        >
          {/* Floating orbit pearls */}
          <img
            src={asset('images/pearl-6.webp')}
            alt=""
            aria-hidden="true"
            className="craft-orbit-pearl pointer-events-none absolute -top-6 left-1/3 z-10 hidden h-12 w-12 object-contain opacity-85 lg:block"
          />
          <img
            src={asset('images/leaf-3.webp')}
            alt=""
            aria-hidden="true"
            className="craft-orbit-pearl pointer-events-none absolute right-1/4 -bottom-6 z-10 hidden h-16 w-16 rotate-12 object-contain opacity-80 lg:block"
          />

          {/* Left Column (1 & 2) */}
          <div className="order-2 space-y-10 lg:order-1 lg:col-span-4 lg:space-y-16">
            {[CRAFT_ITEMS[0], CRAFT_ITEMS[1]].map((item, idx) => (
              <div
                key={item.num}
                className={`craft-quad-card craft-quad-${idx} relative pl-4 sm:pl-6`}
              >
                <span
                  aria-hidden="true"
                  className="watermark-text pointer-events-none absolute -top-10 -left-2 font-display text-[7.5rem] leading-none font-bold"
                >
                  {item.num}
                </span>
                <h3 className="relative z-10 font-serif-tc text-xl font-bold text-[#D8A878]">
                  {item.title}
                </h3>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#C2AB96]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Center Signature Cup + CTA */}
          <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-4">
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#D8A878]/16 blur-3xl"
              />
              <img
                src={asset('images/cup-signature-atelier.webp')}
                alt="琥珀堂經典職人手作招牌杯"
                className="craft-center-cup cup-glow relative z-10 h-72 w-auto object-contain sm:h-80 lg:h-[360px]"
              />
              <button
                type="button"
                onClick={onOrderSignature}
                className="relative z-20 mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#4D7F7B] px-10 text-sm font-semibold tracking-widest text-white shadow-[0_14px_30px_rgba(77,127,123,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5D9490]"
              >
                立即點單
              </button>
            </div>
          </div>

          {/* Right Column (3 & 4) */}
          <div className="order-3 space-y-10 lg:col-span-4 lg:space-y-16">
            {[CRAFT_ITEMS[2], CRAFT_ITEMS[3]].map((item, idx) => (
              <div
                key={item.num}
                className={`craft-quad-card craft-quad-${idx + 2} relative pl-4 sm:pl-6`}
              >
                <span
                  aria-hidden="true"
                  className="watermark-text pointer-events-none absolute -top-10 -left-2 font-display text-[7.5rem] leading-none font-bold"
                >
                  {item.num}
                </span>
                <h3 className="relative z-10 font-serif-tc text-xl font-bold text-[#D8A878]">
                  {item.title}
                </h3>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#C2AB96]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
