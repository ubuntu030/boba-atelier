import { useState } from 'react';
import { AmbientParticles } from './components/AmbientParticles';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TopDrinksSection } from './components/TopDrinksSection';
import { CraftStorySection } from './components/CraftStorySection';
import { FullMenuSection } from './components/FullMenuSection';
import { QuizBannerSection } from './components/QuizBannerSection';
import { TestimonialsFooter } from './components/TestimonialsFooter';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { FlavorQuizModal } from './components/FlavorQuizModal';
import { DRINKS } from './data/drinksData';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import type { CartItem, Drink, IceLevel, SweetnessLevel, ToppingOption } from './types/menu';

export function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'customize' | 'cart'>('customize');
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(DRINKS[0]);
  const [quizOpen, setQuizOpen] = useState(false);

  const { scrollTo } = useSmoothScroll(drawerOpen || quizOpen);

  const topThreeDrinks = DRINKS.filter((d) => d.isTopThree);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const openCustomizeFor = (drink: Drink) => {
    setSelectedDrink(drink);
    setDrawerTab('customize');
    setDrawerOpen(true);
  };

  const openCartDrawer = () => {
    setDrawerTab('cart');
    setDrawerOpen(true);
  };

  const handleAddToCart = (
    drink: Drink,
    sweetness: SweetnessLevel,
    ice: IceLevel,
    toppings: ToppingOption[],
    quantity: number
  ) => {
    const toppingsPrice = toppings.reduce((s, t) => s + t.price, 0);
    const unitPrice = drink.price + toppingsPrice;
    const toppingKey = toppings
      .map((t) => t.id)
      .sort()
      .join(',');
    const cartId = `${drink.id}__${sweetness}__${ice}__${toppingKey}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        { cartId, drink, sweetness, ice, toppings, quantity, unitPrice },
      ];
    });
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AmbientParticles />

      <Navbar
        cartCount={totalCartCount}
        onOpenCart={openCartDrawer}
        onOpenQuiz={() => setQuizOpen(true)}
        onOrderNow={() => openCustomizeFor(DRINKS[0])}
        onNavigate={scrollTo}
      />

      <main className="relative z-20">
        <HeroSection
          onExploreTop={() => scrollTo('#top-drinks')}
          onOrderFeatured={() => openCustomizeFor(DRINKS[0])}
        />

        <TopDrinksSection
          drinks={topThreeDrinks}
          onSelectDrink={openCustomizeFor}
          onExploreFullMenu={() => scrollTo('#full-menu')}
        />

        <CraftStorySection onOrderSignature={() => openCustomizeFor(DRINKS[0])} />

        <FullMenuSection drinks={DRINKS} onSelectDrink={openCustomizeFor} />

        <QuizBannerSection onStartQuiz={() => setQuizOpen(true)} />
      </main>

      <TestimonialsFooter />

      <CustomizeDrawer
        isOpen={drawerOpen}
        initialTab={drawerTab}
        selectedDrink={selectedDrink}
        allDrinks={DRINKS}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onSelectDrink={(d) => setSelectedDrink(d)}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <FlavorQuizModal
        isOpen={quizOpen}
        drinks={DRINKS}
        onClose={() => setQuizOpen(false)}
        onOrderResult={openCustomizeFor}
      />
    </div>
  );
}

export default App;
