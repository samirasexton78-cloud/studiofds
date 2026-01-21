export type Destination = {
  id: string;
  name: string;
  subtitle: string;
  coords: string;
  isPremium: boolean;
  rating: number | null;
  duration: string;
  price: string;
  imageId: string;
};

export const destinations: Destination[] = [
  {
    id: 'algiers',
    name: 'Algiers',
    subtitle: 'The White City',
    coords: '36.7528° N',
    isPremium: true,
    rating: 4.9,
    duration: '07 DAYS',
    price: '$2,400.00',
    imageId: 'algiers',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    subtitle: 'Neon District',
    coords: '35.6764° N',
    isPremium: false,
    rating: null,
    duration: '05 DAYS',
    price: '$3,150.00',
    imageId: 'tokyo',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    subtitle: 'Bio-Luminescent Retreat',
    coords: '3.2028° N',
    isPremium: false,
    rating: null,
    duration: '10 DAYS',
    price: '$5,800.00',
    imageId: 'maldives',
  },
];
