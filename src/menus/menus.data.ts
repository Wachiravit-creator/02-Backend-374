
export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมู',
    shop: 'ร้านป้าสม',
    category: 'rice',
    price: 45,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ข้าวผัดกุ้ง',
    shop: 'ร้านป้าสม',
    category: 'rice',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 3,
    name: 'ผัดไทย',
    shop: 'ร้านลุงชัย',
    category: 'noodle',
    price: 40,
    spicyLevel: 2,
  },
  {
    id: 4,
    name: 'ก๋วยเตี๋ยวหมู',
    shop: 'ร้านลุงชัย',
    category: 'noodle',
    price: 45,
    spicyLevel: 1,
  },
  {
    id: 5,
    name: 'ชาเย็น',
    shop: 'ร้านเครื่องดื่ม',
    category: 'drink',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'น้ำเปล่า',
    shop: 'ร้านเครื่องดื่ม',
    category: 'drink',
    price: 10,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'บัวลอย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 30,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'ลอดช่อง',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ข้าวมันไก่',
    shop: 'ร้านอาหารตามสั่ง',
    category: 'rice',
    price: 50,
    spicyLevel: 0,
  },
  {
    id: 10,
    name: 'มาม่าผัดขี้เมา',
    shop: 'ร้านอาหารตามสั่ง',
    category: 'noodle',
    price: 45,
    spicyLevel: 5,
  },
];
