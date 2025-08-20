export interface Product {
  id: string;
  type: string;
  brand: string;
  sku: string;
  title: string;
  category: string;
  part: string;
  included: string;
  color: string;
  width: string;
  depth: string;
  height: string;
  weight: string;
  price: string;
  technicalInfo?: string;
  description?: string;
  ipRating?: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}