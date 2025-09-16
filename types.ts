
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  imageUrl: string;
  isAvailable: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  logoUrl: string;
}