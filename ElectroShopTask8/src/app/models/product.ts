export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  rating: number;
  discountPercentage: number;
  thumbnail: string;
  stock: number;
  weight?: number;
}