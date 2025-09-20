export type Category = 'Fruits' | 'Vegetables' | 'Dairy' | 'Snacks' | 'Bakery';

export type Item = {
  id: string;
  name: string;
  price: number;
  category: Category;
  description?: string;
  image?: string;
};
