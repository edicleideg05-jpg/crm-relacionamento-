import { Client, Segment, Mood, Product } from '../types';

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Perfume Floral 50ml', price: 250, category: 'Beleza', image: 'https://picsum.photos/200/200?random=1' },
  { id: 'p2', name: 'Kit Skincare Dia', price: 180, category: 'Beleza', image: 'https://picsum.photos/200/200?random=2' },
  { id: 'p3', name: 'Batom Matte Vermelho', price: 60, category: 'Maquiagem', image: 'https://picsum.photos/200/200?random=3' },
  { id: 'p4', name: 'Hidratante Corporal', price: 90, category: 'Corpo', image: 'https://picsum.photos/200/200?random=4' },
  { id: 'p5', name: 'Serum Vitamina C', price: 120, category: 'Rosto', image: 'https://picsum.photos/200/200?random=5' },
];

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

const subDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return formatDate(d);
};

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Ana Silva',
    email: 'ana.silva@email.com',
    phone: '(11) 99999-1111',
    avatar: 'https://picsum.photos/200/200?random=10',
    birthDate: formatDate(new Date(1990, today.getMonth(), today.getDate() + 2)), // Birthday in 2 days
    joinDate: subDays(400),
    segment: Segment.VIP,
    mood: Mood.HAPPY,
    totalSpent: 2450,
    lastPurchaseDate: subDays(15),
    tags: ['Ama perfumes', 'Paga à vista', 'Influenciadora'],
    preferences: {
      favoriteColor: 'Vermelho',
      size: 'M',
      style: 'Clássico',
      contactChannel: 'WhatsApp'
    },
    notes: [
      { id: 'n1', date: subDays(10), content: 'Cliente adorou o brinde enviado.', author: 'Sistema' }
    ],
    purchases: [
      { id: 'pur1', date: subDays(15), products: [PRODUCTS[0], PRODUCTS[2]], total: 310 },
      { id: 'pur2', date: subDays(45), products: [PRODUCTS[1]], total: 180 },
    ]
  },
  {
    id: '2',
    name: 'Carlos Oliveira',
    email: 'carlos.o@email.com',
    phone: '(21) 98888-2222',
    avatar: 'https://picsum.photos/200/200?random=11',
    birthDate: '1985-05-12',
    joinDate: subDays(600),
    segment: Segment.AT_RISK,
    mood: Mood.NEUTRAL,
    totalSpent: 890,
    lastPurchaseDate: subDays(75),
    tags: ['Compra presentes', 'Indeciso'],
    preferences: {
      contactChannel: 'Email',
      style: 'Casual'
    },
    notes: [
      { id: 'n2', date: subDays(70), content: 'Disse que achou o frete caro na última vez.', author: 'Atendente 1' }
    ],
    purchases: [
      { id: 'pur3', date: subDays(75), products: [PRODUCTS[3]], total: 90 },
    ]
  },
  {
    id: '3',
    name: 'Mariana Costa',
    email: 'mari.costa@email.com',
    phone: '(31) 97777-3333',
    avatar: 'https://picsum.photos/200/200?random=12',
    birthDate: '1995-11-30',
    joinDate: subDays(20),
    segment: Segment.NEW,
    mood: Mood.HAPPY,
    totalSpent: 120,
    lastPurchaseDate: subDays(20),
    tags: ['Novo Lead', 'Veio do Instagram'],
    preferences: {
      contactChannel: 'WhatsApp',
      size: 'P'
    },
    notes: [],
    purchases: [
      { id: 'pur4', date: subDays(20), products: [PRODUCTS[4]], total: 120 },
    ]
  },
  {
    id: '4',
    name: 'Fernanda Souza',
    email: 'fe.souza@email.com',
    phone: '(41) 96666-4444',
    avatar: 'https://picsum.photos/200/200?random=13',
    birthDate: formatDate(new Date(1988, today.getMonth(), today.getDate())), // Birthday TODAY
    joinDate: subDays(300),
    segment: Segment.ACTIVE,
    mood: Mood.HAPPY,
    totalSpent: 600,
    lastPurchaseDate: subDays(35),
    tags: ['Gosta de promoções'],
    preferences: {
      contactChannel: 'WhatsApp',
      favoriteColor: 'Azul'
    },
    notes: [],
    purchases: [
      { id: 'pur5', date: subDays(35), products: [PRODUCTS[0]], total: 250 }
    ]
  },
  {
    id: '5',
    name: 'Roberto Lima',
    email: 'beto@email.com',
    phone: '(51) 95555-5555',
    avatar: 'https://picsum.photos/200/200?random=14',
    birthDate: '1980-02-15',
    joinDate: subDays(900),
    segment: Segment.INACTIVE,
    mood: Mood.UNHAPPY,
    totalSpent: 1500,
    lastPurchaseDate: subDays(130),
    tags: ['Ex-VIP', 'Reclamou da entrega'],
    preferences: {
      contactChannel: 'Email'
    },
    notes: [
      { id: 'n3', date: subDays(120), content: 'Abriu ticket reclamando de atraso.', author: 'SAC' }
    ],
    purchases: []
  }
];

export const getProducts = () => PRODUCTS;