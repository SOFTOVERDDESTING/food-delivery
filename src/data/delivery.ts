export interface DeliveryDistrict {
  id: string;
  name: string;
  fee: number; // in RUB
}

export const deliveryDistricts: DeliveryDistrict[] = [
  { id: 'smolenskaya', name: 'Смоленская', fee: 100 },
  { id: 'grigoryevskaya', name: 'Григорьевская', fee: 250 },
  { id: 'stavropolskaya', name: 'Ставропольская', fee: 350 },
  { id: 'krepostnaya', name: 'Крепостная', fee: 350 },
];

export const deliveryTimeEstimate = '40–50 минут';
