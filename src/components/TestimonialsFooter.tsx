import { MapPin, Clock, Instagram, MessageCircle, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: '林品妍 · 建築設計師',
    drink: '雲頂芝士鐵觀音歐蕾',
    quote: '重焙鐵觀音的炭火焦香跟海鹽芝士太搭了，白玉珍珠不會死甜，喝完完全不膩口。',
  },
  {
    name: '陳柏諺 · 咖啡烘焙師',
    drink: '琥珀黑糖珍珠厚鮮奶',
    quote: '手炒黑糖的尾韻竟然喝得出焦糖與微苦層次，溫熱波霸軟彈適中，是目前心目中台北前三名。',
  },
  {
    name: '蘇語晴 · 品牌主理人',
    drink: '宇治抹茶黑糖波霸拿鐵',
    quote: '茶粉是真的一番茶現刷，搭配黑糖波霸居然毫無違和感，整杯視覺和味覺都非常高級。',
  },
];

export function TestimonialsFooter() {
  return (
    <footer className="relative border-t border-[#D8A878]/12 bg-[#160D09]/90 pt-16 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Social Proof Row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="glass-panel rounded-2xl p-5"
            >
              <div className="flex items-center justify-between text-xs text-[#D8A878]">
                <span>{item.drink}</span>
                <span className="inline-flex items-center gap-0.5 text-[#E59A46]">
                  <Star className="h-3 w-3 fill-[#E59A46]" aria-hidden="true" />
                  5.0
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#F5E9DC]/90">
                「{item.quote}」
              </p>
              <footer className="mt-3 text-[11px] font-medium text-[#C2AB96]">
                — {item.name}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Store Info & Brand Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#D8A878]/12 pt-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.22em] text-[#F5E9DC]">
              BOBA <span className="text-[#D8A878]">ATELIER</span> · 琥珀堂
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C2AB96]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D8A878]" />
                台北大安旗艦店：台北市大安區敦化南路一段 187 巷 28 號
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D8A878]" />
                每日營業 11:00 — 22:00
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#C2AB96]">
            <a
              href="#hero"
              className="glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-4 transition-colors hover:text-[#F5E9DC]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#D8A878]" />
              Instagram
            </a>
            <a
              href="#hero"
              className="glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-4 transition-colors hover:text-[#F5E9DC]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D8A878]" />
              LINE 官方預約
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] tracking-wider text-[#C2AB96]/60">
          © {new Date().getFullYear()} BOBA ATELIER 琥珀堂職人黑糖珍奶專賣店. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
