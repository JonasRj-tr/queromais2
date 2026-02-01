
export type Category = 'Início' | 'Acessórios' | 'Roupas';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export interface StoreConfig {
  whatsapp: string;
  instagram: string;
  facebook: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
