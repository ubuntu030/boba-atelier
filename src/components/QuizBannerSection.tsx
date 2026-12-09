import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { asset } from '../utils/asset';

gsap.registerPlugin(ScrollTrigger);

interface QuizBannerSectionProps {
  onStartQuiz: () => void;
}

export function QuizBannerSection({ onStartQuiz }: QuizBannerSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.quiz-ladle-visual', {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to('.quiz-pearl-float-a', {
          yPercent: -48,
          rotation: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        });

        gsap.to('.quiz-pearl-float-b', {
          yPercent: -30,
          rotation: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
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
      id="quiz-banner"
      ref={sectionRef}
      className="relative overflow-x-clip py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel relative rounded-[32px] px-7 py-12 sm:px-12 sm:py-14 lg:pr-[44%]">
          {/* Soft inner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 right-12 h-64 w-64 rounded-full bg-[#D8A878]/14 blur-[80px]"
          />

          <div className="relative z-20 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] text-[#D8A878] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#E59A46]" />
              Flavor Sommelier Quiz
            </span>
            <h2 className="mt-3 font-serif-tc text-2xl leading-snug font-bold text-[#F5E9DC] sm:text-4xl">
              找出最適合今日心境的
              <br />
              <span className="text-[#D8A878]">命定琥珀珍奶</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C2AB96] sm:text-base">
              回答 3 個關於茶韻濃淡與口感嚼勁的風味直覺題，讓琥珀堂專屬調飲師為你配對今日最契合的茶湯與黃金甜冰比例。
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#9E846E] px-9 text-sm font-bold tracking-wider text-[#1B110C] shadow-[0_12px_28px_rgba(158,132,110,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B29780]"
              >
                開始風味測驗
              </button>
            </div>
          </div>

          {/* Overlapping Wooden Ladle & Levitating Pearls (inspired by reference bottom-right scoop) */}
          <div className="mt-10 flex justify-end lg:static lg:mt-0">
            <div className="quiz-ladle-visual relative lg:pointer-events-none lg:absolute lg:-right-6 lg:-bottom-12 lg:w-[410px]">
              <img
                src={asset('images/wooden-ladle-pearls.webp')}
                alt="職人原木長杓舀起飛舞黑糖珍珠"
                className="cup-glow h-auto w-full max-w-[360px] object-contain lg:max-w-none"
              />
            </div>

            <img
              src={asset('images/pearl-1.webp')}
              alt=""
              aria-hidden="true"
              className="quiz-pearl-float-a pointer-events-none absolute -top-10 right-52 z-30 hidden h-14 w-14 object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.85)] lg:block"
            />
            <img
              src={asset('images/pearl-2.webp')}
              alt=""
              aria-hidden="true"
              className="quiz-pearl-float-b pointer-events-none absolute -top-20 right-24 z-30 hidden h-10 w-10 object-contain opacity-90 drop-shadow-[0_12px_14px_rgba(0,0,0,0.8)] lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
