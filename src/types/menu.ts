export type DrinkCategory = 'all' | 'fresh-milk' | 'cheese-foam' | 'signature-tea';

export interface Drink {
  id: string;
  name: string;
  englishName: string;
  category: Exclude<DrinkCategory, 'all'>;
  price: number;
  rating: number;
  ratioSummary: string;
  description: string;
  image: string;
  isTopThree: boolean;
  calories: string;
  recommendedSweetness: SweetnessLevel;
  recommendedIce: IceLevel;
  caffeineNote: string;
  tags: string[];
}

export type SweetnessLevel = '琥珀全糖 (100%)' | '黃金七分 (70%)' | '微糖三分 (30%)' | '無糖茶韻 (0%)';
export type IceLevel = '正常冰' | '少冰' | '去冰' | '溫熱飲';

export interface ToppingOption {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartId: string;
  drink: Drink;
  sweetness: SweetnessLevel;
  ice: IceLevel;
  toppings: ToppingOption[];
  quantity: number;
  unitPrice: number;
}

export interface QuizOption {
  id: string;
  label: string;
  subtitle: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  question: string;
  options: QuizOption[];
}
