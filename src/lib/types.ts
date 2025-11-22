export type UserRole = 'cook' | 'eater';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
};

export type Review = {
  id: string;
  rating: number;
  comment: string;
  author: Pick<User, 'name' | 'avatarUrl'>;
  createdAt: string;
};

export type FoodListing = {
  id: string;
  title: string;
  description: string;
  price: number;
  servings: number;
  cook: Pick<User, 'id' | 'name' | 'avatarUrl'>;
  imageUrl: string;
  imageHint: string;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  reviews: Review[];
  createdAt: string;
};
