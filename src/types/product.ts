
export interface ProductImage {
  url: string;
  publicId: string;
  _id?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  shortDescription?: string;
  composition?: string;
  packaging?: string;
  manufacturer?: string;
  images?: ProductImage[];
  isActive: boolean;
  featured?: boolean;
}

export interface ProductApiResponse {
  success: boolean;
  total: number;
  page: number;
  pages: number;
  products: Product[];
}
