import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ICE_OPTIONS, SWEETNESS_OPTIONS, TOPPING_OPTIONS } from '../data/drinksData';
import type { CartItem, Drink, IceLevel, SweetnessLevel, ToppingOption } from '../types/menu';
import { asset } from '../utils/asset';

interface CustomizeDrawerProps {
  isOpen: boolean;
  initialTab: 'customize' | 'cart';
  selectedDrink: Drink | null;
  allDrinks: Drink[];
  cart: CartItem[];
  onClose: () => void;
  onSelectDrink: (drink: Drink) => void;
  onAddToCart: (
    drink: Drink,
    sweetness: SweetnessLevel,
    ice: IceLevel,
    toppings: ToppingOption[],
    quantity: number
  ) => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export function CustomizeDrawer({
  isOpen,
  initialTab,
  selectedDrink,
  allDrinks,
  cart,
  onClose,
  onSelectDrink,
  onAddToCart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<'customize' | 'cart'>(initialTab);
  const [sweetness, setSweetness] = useState<SweetnessLevel>('黃金七分 (70%)');
  const [ice, setIce] = useState<IceLevel>('少冰');
  const [toppings, setToppings] = useState<ToppingOption[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const activeDrink = selectedDrink ?? allDrinks[0];

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (activeDrink) {
      setSweetness(activeDrink.recommendedSweetness);
      setIce(activeDrink.recommendedIce);
      setToppings([]);
      setQuantity(1);
    }
  }, [activeDrink]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const toggleTopping = (opt: ToppingOption) => {
    setToppings((prev) =>
      prev.some((t) => t.id === opt.id)
        ? prev.filter((t) => t.id !== opt.id)
        : [...prev, opt]
    );
  };

  const toppingsCost = toppings.reduce((sum, t) => sum + t.price, 0);
  const unitPrice = (activeDrink?.price ?? 0) + toppingsCost;
  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAdd = () => {
    if (!activeDrink) return;
    onAddToCart(activeDrink, sweetness, ice, toppings, quantity);
    setOrderSubmitted(false);
    setTab('cart');
  };

  const handleCheckout = () => {
    onClearCart();
    setOrderSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="飲品客製化與點單購物車">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0705]/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D8A878]/18 bg-[#1E130D] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D8A878]/15 px-6 py-4">
              <div className="flex items-center gap-2 rounded-full bg-[#150D09] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setOrderSubmitted(false);
                    setTab('customize');
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    tab === 'customize'
                      ? 'bg-[#D8A878] text-[#1B110C]'
                      : 'text-[#C2AB96] hover:text-[#F5E9DC]'
                  }`}
                >
                  客製特調
                </button>
                <button
                  type="button"
                  onClick={() => setTab('cart')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    tab === 'cart'
                      ? 'bg-[#D8A878] text-[#1B110C]'
                      : 'text-[#C2AB96] hover:text-[#F5E9DC]'
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>購物車 ({cartCount})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="關閉抽屜"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#C2AB96] transition-colors hover:bg-[#D8A878]/12 hover:text-[#F5E9DC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5" data-lenis-prevent>
              {tab === 'customize' && activeDrink && (
                <div className="space-y-6">
                  {/* Drink Selector Strip */}
                  <div>
                    <label className="text-xs font-semibold tracking-wider text-[#C2AB96]">
                      選擇飲品基底
                    </label>
                    <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
                      {allDrinks.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => onSelectDrink(d)}
                          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            d.id === activeDrink.id
                              ? 'border-[#D8A878] bg-[#D8A878]/20 text-[#F5E9DC]'
                              : 'border-[#D8A878]/15 text-[#C2AB96] hover:border-[#D8A878]/35'
                          }`}
                        >
                          {d.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Drink Preview */}
                  <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
                    <img
                      src={asset(activeDrink.image)}
                      alt={activeDrink.name}
                      className="h-24 w-auto shrink-0 object-contain"
                    />
                    <div>
                      <span className="text-[11px] font-medium tracking-widest text-[#D8A878] uppercase">
                        {activeDrink.englishName}
                      </span>
                      <h3 className="mt-0.5 font-serif-tc text-lg font-bold text-[#F5E9DC]">
                        {activeDrink.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#C2AB96]">{activeDrink.ratioSummary}</p>
                      <p className="mt-2 font-display text-lg font-bold text-[#E59A46]">
                        NT$ {activeDrink.price}
                      </p>
                    </div>
                  </div>

                  {/* Sweetness */}
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#D8A878]">
                      甜度比例（推薦：{activeDrink.recommendedSweetness}）
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {SWEETNESS_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSweetness(opt)}
                          className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                            sweetness === opt
                              ? 'border-[#4D7F7B] bg-[#4D7F7B]/25 text-white'
                              : 'border-[#D8A878]/15 bg-[#2A1B12]/60 text-[#C2AB96] hover:border-[#D8A878]/35'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ice */}
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#D8A878]">
                      冰量溫度（推薦：{activeDrink.recommendedIce}）
                    </p>
                    <div className="mt-2.5 grid grid-cols-4 gap-2">
                      {ICE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setIce(opt)}
                          className={`rounded-xl border px-2 py-2.5 text-center text-xs font-medium transition-all ${
                            ice === opt
                              ? 'border-[#4D7F7B] bg-[#4D7F7B]/25 text-white'
                              : 'border-[#D8A878]/15 bg-[#2A1B12]/60 text-[#C2AB96] hover:border-[#D8A878]/35'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Toppings */}
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#D8A878]">
                      職人加料升級（可複選）
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {TOPPING_OPTIONS.map((opt) => {
                        const checked = toppings.some((t) => t.id === opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleTopping(opt)}
                            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all ${
                              checked
                                ? 'border-[#D8A878] bg-[#D8A878]/18 text-[#F5E9DC]'
                                : 'border-[#D8A878]/15 bg-[#2A1B12]/60 text-[#C2AB96] hover:border-[#D8A878]/35'
                            }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded border ${
                                  checked
                                    ? 'border-[#D8A878] bg-[#D8A878] text-[#1B110C]'
                                    : 'border-[#C2AB96]/40'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                              {opt.name}
                            </span>
                            <span className="text-[#D8A878]">+ NT$ {opt.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'cart' && (
                <div className="space-y-4">
                  {orderSubmitted ? (
                    <div className="glass-panel rounded-3xl p-7 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4D7F7B] text-white">
                        <Check className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 font-serif-tc text-xl font-bold text-[#F5E9DC]">
                        訂單已傳送至吧台！
                      </h3>
                      <p className="mt-2 text-sm text-[#C2AB96]">
                        取餐編號：<span className="font-display font-bold text-[#E59A46]">#A-048</span>
                        <br />
                        職人調飲師正現炒黑糖與手搖萃茶，約 6 分鐘後可於大安旗艦店取餐。
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setOrderSubmitted(false);
                          setTab('customize');
                        }}
                        className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#4D7F7B] px-7 text-xs font-semibold text-white hover:bg-[#5D9490]"
                      >
                        再點一杯特調
                      </button>
                    </div>
                  ) : cart.length === 0 ? (
                    <div className="py-16 text-center">
                      <ShoppingBag className="mx-auto h-10 w-10 text-[#C2AB96]/45" />
                      <p className="mt-4 text-sm text-[#C2AB96]">
                        點單清單目前空空的，先挑選一杯喜歡的琥珀珍奶吧！
                      </p>
                      <button
                        type="button"
                        onClick={() => setTab('customize')}
                        className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[#4D7F7B] px-6 text-xs font-semibold text-white"
                      >
                        立即客製飲品
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.cartId}
                        className="glass-panel flex items-center gap-3.5 rounded-2xl p-3.5"
                      >
                        <img
                          src={asset(item.drink.image)}
                          alt={item.drink.name}
                          className="h-20 w-auto shrink-0 object-contain"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif-tc text-sm font-bold text-[#F5E9DC]">
                              {item.drink.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartId)}
                              aria-label={`移除 ${item.drink.name}`}
                              className="text-[#C2AB96]/70 hover:text-[#E59A46]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-[11px] text-[#C2AB96]">
                            {item.sweetness} · {item.ice}
                            {item.toppings.length > 0 &&
                              ` · +${item.toppings.map((t) => t.name).join('、')}`}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8A878]/20 px-2 py-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.cartId, -1)}
                                aria-label="減少數量"
                                className="flex h-6 w-6 items-center justify-center text-[#C2AB96] hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-semibold text-[#F5E9DC]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.cartId, 1)}
                                aria-label="增加數量"
                                className="flex h-6 w-6 items-center justify-center text-[#C2AB96] hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-display text-base font-bold text-[#E59A46]">
                              NT$ {item.unitPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            {tab === 'customize' && activeDrink && (
              <div className="border-t border-[#D8A878]/15 bg-[#160D09] px-6 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3 rounded-full border border-[#D8A878]/20 px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="減少杯數"
                      className="flex h-7 w-7 items-center justify-center text-[#C2AB96] hover:text-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-4 text-center text-sm font-bold text-[#F5E9DC]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="增加杯數"
                      className="flex h-7 w-7 items-center justify-center text-[#C2AB96] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#4D7F7B] px-5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#5D9490]"
                  >
                    <span>加入點單 · NT$ {unitPrice * quantity}</span>
                  </button>
                </div>
              </div>
            )}

            {tab === 'cart' && cart.length > 0 && !orderSubmitted && (
              <div className="border-t border-[#D8A878]/15 bg-[#160D09] px-6 py-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-[#C2AB96]">總計 ({cartCount} 杯)</span>
                  <span className="font-display text-2xl font-bold text-[#F5E9DC]">
                    NT$ {cartTotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#4D7F7B] text-sm font-semibold tracking-wider text-white shadow-lg transition-colors hover:bg-[#5D9490]"
                >
                  送出職人點單
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
