import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Star } from 'lucide-react';
import type { Drink } from '../types/menu';
import { asset } from '../utils/asset';

gsap.registerPlugin(ScrollTrigger);

interface TopDrinksSectionProps {
  drinks: Drink[];
  onSelectDrink: (drink: Drink) => void;
  onExploreFullMenu: () => void;
}

function TiltDrinkCard({
  drink,
  index,
  onSelect,
}: {
  drink: Drink;
  index: number;
  onSelect: (drink: Drink) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glowX: 50, glowY: 50 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const onMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, glowX: 50, glowY: 50 });
  };

  return (
    <article
      className="top-drink-card group relative mt-24 flex flex-col sm:mt-28"
      style={{ perspective: '1000px' }}
    >
      <div
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="glass-panel relative flex flex-1 flex-col rounded-[28px] px-6 pt-28 pb-7 transition-transform duration-300 ease-out sm:px-7 sm:pt-32"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle cursor spotlight sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(216,168,120,0.16), transparent 65%)`,
          }}
        />

        {/* Arch backdrop behind protruding cup (echoing BODREN reference card arch) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-1/2 h-36 w-36 -translate-x-1/2 rounded-t-[44px] rounded-b-2xl bg-gradient-to-b from-[#D8A878]/18 via-[#D8A878]/8 to-transparent"
        />

        {/* Protruding Cup Image */}
        <div className="pointer-events-none absolute -top-28 left-1/2 z-10 w-44 -translate-x-1/2 transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.03] sm:w-48">
          <img
            src={asset(drink.image)}
            alt={drink.name}
            className="cup-glow mx-auto h-52 w-auto object-contain sm:h-56"
          />
        </div>

        {/* Rating Badge */}
        <div className="relative z-20 mb-4 flex items-center justify-end">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5E9DC] px-2.5 py-0.5 text-xs font-bold text-[#1B110C] shadow-md">
            <span>{drink.rating.toFixed(1)}</span>
            <Star className="h-3 w-3 fill-[#E59A46] text-[#E59A46]" aria-hidden="true" />
          </span>
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-1 flex-col">
          <span className="truncate font-display text-[11px] font-semibold tracking-[0.16em] text-[#D8A878]/85 uppercase">
            No.0{index + 1} · {drink.englishName}
          </span>
          <h3 className="mt-1.5 font-serif-tc text-xl font-bold text-[#F5E9DC]">
            {drink.name}
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-[#C2AB96]">
            {drink.ratioSummary}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#C2AB96]/80">
            {drink.description}
          </p>

          {/* Price & Add Button */}
          <div className="mt-auto flex items-center justify-between pt-6">
            <div>
              <span className="text-xs text-[#C2AB96]">NT$</span>
              <span className="ml-1 font-display text-2xl font-bold text-[#F5E9DC]">
                {drink.price}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelect(drink)}
              aria-label={`客製點選 ${drink.name}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4D7F7B] text-white shadow-[0_8px_20px_rgba(77,127,123,0.38)] transition-all duration-200 hover:scale-110 hover:bg-[#5D9490]"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TopDrinksSection({
  drinks,
  onSelectDrink,
  onExploreFullMenu,
}: TopDrinksSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.top-watermark', {
          yPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });

        gsap.to('.top-parallax-pearl-slow', {
          yPercent: -24,
          rotation: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to('.top-parallax-pearl-fast', {
          yPercent: -44,
          rotation: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        });

        gsap.from('.top-drink-card', {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.top-cards-grid',
            start: 'top 82%',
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
      id="top-drinks"
      ref={sectionRef}
      className="relative overflow-x-clip py-20 sm:py-28"
    >
      {/* Giant semi-transparent TOP watermark */}
      <div
        aria-hidden="true"
        className="top-watermark watermark-text pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 font-display text-[10rem] leading-none font-bold tracking-[0.14em] sm:text-[15rem] lg:text-[19rem]"
      >
        TOP
      </div>

      {/* Left floating parallax pearls & roasted tea leaves */}
      <img
        src={asset('images/pearl-3.webp')}
        alt=""
        aria-hidden="true"
        className="top-parallax-pearl-fast pointer-events-none absolute top-28 -left-4 z-20 hidden h-20 w-20 object-contain blur-[1.5px] drop-shadow-[0_20px_24px_rgba(0,0,0,0.85)] md:block lg:left-6"
      />
      <img
        src={asset('images/pearl-4.webp')}
        alt=""
        aria-hidden="true"
        className="top-parallax-pearl-slow pointer-events-none absolute top-56 left-6 z-10 hidden h-14 w-14 object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)] md:block lg:left-16"
      />
      <img
        src={asset('images/leaf-2.webp')}
        alt=""
        aria-hidden="true"
        className="top-parallax-pearl-slow pointer-events-none absolute bottom-24 right-4 z-10 hidden h-20 w-20 -rotate-12 object-contain opacity-85 drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)] md:block lg:right-12"
      />
      <img
        src={asset('images/pearl-5.webp')}
        alt=""
        aria-hidden="true"
        className="top-parallax-pearl-fast pointer-events-none absolute right-10 top-14 z-10 hidden h-12 w-12 object-contain opacity-90 drop-shadow-[0_12px_16px_rgba(0,0,0,0.75)] md:block"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#D8A878] uppercase">
            Signature Selection
          </p>
          <h2 className="mt-2 font-serif-tc text-3xl font-bold text-[#F5E9DC] sm:text-4xl">
            職人推薦 TOP 3 人氣珍奶
          </h2>
        </div>

        <div className="top-cards-grid mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
          {drinks.map((drink, idx) => (
            <TiltDrinkCard
              key={drink.id}
              drink={drink}
              index={idx}
              onSelect={onSelectDrink}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={onExploreFullMenu}
            className="inline-flex items-center gap-2 border-b border-[#D8A878]/50 pb-1 text-sm font-medium tracking-wider text-[#D8A878] transition-colors hover:border-[#F5E9DC] hover:text-[#F5E9DC]"
          >
            探索完整職人茶單
          </button>
        </div>
      </div>
    </section>
  );
}
