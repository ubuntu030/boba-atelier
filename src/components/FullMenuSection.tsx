import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import type { Drink, DrinkCategory } from '../types/menu';
import { asset } from '../utils/asset';

interface FullMenuSectionProps {
  drinks: Drink[];
  onSelectDrink: (drink: Drink) => void;
}

const CATEGORIES: { id: DrinkCategory; label: string }[] = [
  { id: 'all', label: '全部職人茶單' },
  { id: 'fresh-milk', label: '厚鮮奶與黑糖' },
  { id: 'cheese-foam', label: '岩韻芝士奶蓋' },
  { id: 'signature-tea', label: '單品原葉茶韻' },
];

export function FullMenuSection({ drinks, onSelectDrink }: FullMenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DrinkCategory>('all');

  const filteredDrinks =
    activeCategory === 'all'
      ? drinks
      : drinks.filter((d) => d.category === activeCategory);

  return (
    <section
      id="full-menu"
      className="relative overflow-x-clip py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#D8A878] uppercase">
              Full Tasting Menu
            </p>
            <h2 className="mt-2 font-serif-tc text-3xl font-bold text-[#F5E9DC] sm:text-4xl">
              琥珀堂完整嚴選茶單
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="茶單分類篩選"
            className="glass-pill flex flex-wrap items-center gap-1.5 rounded-full p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                    active ? 'text-[#1B110C]' : 'text-[#F5E9DC]/80 hover:text-[#F5E9DC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D8A878]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDrinks.map((drink) => (
            <article
              key={drink.id}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8A878]/35"
            >
              <div className="flex items-start gap-4">
                <div className="relative flex h-32 w-24 shrink-0 items-center justify-center rounded-2xl bg-[#1B110C]/55 p-2">
                  <img
                    src={asset(drink.image)}
                    alt={drink.name}
                    className="h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {drink.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#D8A878]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#D8A878]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#F5E9DC]">
                      {drink.rating.toFixed(1)}
                      <Star className="h-3 w-3 fill-[#E59A46] text-[#E59A46]" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif-tc text-lg font-bold text-[#F5E9DC]">
                    {drink.name}
                  </h3>
                  <p className="font-display text-xs tracking-wider text-[#C2AB96]">
                    {drink.englishName}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#C2AB96]/90">
                    {drink.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D8A878]/12 pt-4">
                <div className="text-xs text-[#C2AB96]">
                  <span>{drink.caffeineNote}</span>
                  <span className="mx-1.5">·</span>
                  <span>{drink.calories}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-xl font-bold text-[#F5E9DC]">
                    NT$ {drink.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectDrink(drink)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#4D7F7B] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#5D9490]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    客製點單
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
