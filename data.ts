
import { Product, StoreConfig } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bolsa Matelassê Bege Premium',
    price: 199.00,
    category: 'Acessórios',
    description: 'Bolsa de luxo com acabamento em matelassê e alça de corrente.',
    image: 'https://images.unsplash.com/photo-1584917033904-493bb3ce3ff1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Vestido Floral Verão Silk',
    price: 229.00,
    category: 'Roupas',
    description: 'Vestido leve com estampa floral, ideal para dias quentes.',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800'
  }
];

export const INITIAL_CONFIG: StoreConfig = {
  whatsapp: '5500000000000',
  instagram: 'https://instagram.com/queromais',
  facebook: 'https://facebook.com/queromais'
};
