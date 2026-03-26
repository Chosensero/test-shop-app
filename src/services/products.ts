import api from './api';
import { Product } from '@/types';

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const productService = {
  async getProducts(limit = 12): Promise<Product[]> {
    const { data } = await api.get<ProductsResponse>(`/products?limit=${limit}`);
    return data.products;
  },
};
