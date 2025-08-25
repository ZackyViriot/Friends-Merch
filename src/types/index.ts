export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: 'tshirt' | 'mug' | 'poster' | 'hoodie' | 'accessories';
  friendsTheme: 'central-perk' | 'lobster' | 'pivot' | 'smelly-cat' | 'how-you-doin' | 'general';
}

export interface CartItem extends Product {
  quantity: number;
}