import type { MenuItem, Order, Customer, OrderItem, QueueState } from './types'

// Sample Menu Items
export const menuItems: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'ไก่ย่าง',
    description: 'ไก่ย่างรสเด็ด หมักสูตรพิเศษ เสิร์ฟพร้อมน้ำจิ้มแจ่ว',
    price: 120,
    category: 'main',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-2',
    name: 'ส้มตำไทย',
    description: 'ส้มตำรสจัดจ้าน ใส่กุ้งแห้ง ถั่วลิสง',
    price: 60,
    category: 'appetizer',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-3',
    name: 'ข้าวเหนียว',
    description: 'ข้าวเหนียวนึ่งใหม่ หอมนุ่ม',
    price: 15,
    category: 'main',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-4',
    name: 'ลาบหมู',
    description: 'ลาบหมูสดใหม่ รสจัด ใส่ข้าวคั่ว',
    price: 80,
    category: 'main',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-5',
    name: 'น้ำอ้อยสด',
    description: 'น้ำอ้อยคั้นสดใหม่ เย็นชื่นใจ',
    price: 25,
    category: 'drink',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-6',
    name: 'น้ำมะนาวโซดา',
    description: 'น้ำมะนาวโซดา เปรี้ยวซ่า สดชื่น',
    price: 35,
    category: 'drink',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-7',
    name: 'หมูปิ้ง',
    description: 'หมูปิ้งหมักนุ่ม ย่างจนหอม',
    price: 10,
    category: 'appetizer',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-8',
    name: 'ข้าวมันไก่',
    description: 'ข้าวมันไก่ต้ม เนื้อนุ่ม พร้อมน้ำจิ้ม',
    price: 50,
    category: 'main',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-9',
    name: 'ข้าวเหนียวมะม่วง',
    description: 'ข้าวเหนียวมูน กับมะม่วงสุก หวานมัน',
    price: 65,
    category: 'dessert',
    isAvailable: true,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
  {
    id: 'menu-10',
    name: 'แกงเขียวหวานไก่',
    description: 'แกงเขียวหวานไก่ รสชาติกลมกล่อม',
    price: 70,
    category: 'main',
    isAvailable: false,
    createdAt: new Date('2026-01-01'),
    updatedAt: new Date('2026-03-01'),
  },
]

// Sample Customers
export const customers: Customer[] = [
  {
    id: 'cust-1',
    lineUserId: 'U1234567890abcdef',
    displayName: 'คุณสมชาย',
    pictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=somchai',
    phone: '081-234-5678',
    address: 'บ้านเลขที่ 88 หมู่บ้านสุขสันต์',
  },
  {
    id: 'cust-2',
    lineUserId: 'U2345678901bcdefg',
    displayName: 'คุณสมหญิง',
    pictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=somying',
    phone: '082-345-6789',
    address: 'คอนโด ABC ห้อง 1234',
  },
  {
    id: 'cust-3',
    lineUserId: 'U3456789012cdefgh',
    displayName: 'คุณวิชัย',
    pictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wichai',
    phone: '083-456-7890',
  },
  {
    id: 'cust-4',
    lineUserId: 'U4567890123defghi',
    displayName: 'คุณมาลี',
    pictureUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=malee',
    phone: '084-567-8901',
  },
]

// Helper function to create order items
function createOrderItem(menuId: string, quantity: number, note?: string): OrderItem {
  const menu = menuItems.find(m => m.id === menuId)!
  return {
    id: `item-${Math.random().toString(36).substr(2, 9)}`,
    menuItem: menu,
    quantity,
    note,
    subtotal: menu.price * quantity,
  }
}

// Sample Orders
export const orders: Order[] = [
  {
    id: 'order-001',
    queueNumber: 1,
    customer: customers[0],
    items: [
      createOrderItem('menu-1', 2, 'ไม่ใส่พริก'),
      createOrderItem('menu-3', 4),
      createOrderItem('menu-2', 1),
    ],
    totalAmount: 355,
    status: 'COMPLETED',
    createdAt: new Date('2026-03-12T09:15:00'),
    updatedAt: new Date('2026-03-12T09:45:00'),
    acceptedAt: new Date('2026-03-12T09:17:00'),
    preparedAt: new Date('2026-03-12T09:25:00'),
    readyAt: new Date('2026-03-12T09:35:00'),
    paidAt: new Date('2026-03-12T09:40:00'),
    completedAt: new Date('2026-03-12T09:45:00'),
  },
  {
    id: 'order-002',
    queueNumber: 2,
    customer: customers[1],
    items: [
      createOrderItem('menu-8', 2),
      createOrderItem('menu-5', 2),
    ],
    totalAmount: 150,
    status: 'COMPLETED',
    createdAt: new Date('2026-03-12T09:30:00'),
    updatedAt: new Date('2026-03-12T10:00:00'),
    acceptedAt: new Date('2026-03-12T09:32:00'),
    preparedAt: new Date('2026-03-12T09:40:00'),
    readyAt: new Date('2026-03-12T09:50:00'),
    paidAt: new Date('2026-03-12T09:55:00'),
    completedAt: new Date('2026-03-12T10:00:00'),
  },
  {
    id: 'order-003',
    queueNumber: 3,
    customer: customers[2],
    items: [
      createOrderItem('menu-4', 1),
      createOrderItem('menu-3', 2),
      createOrderItem('menu-7', 5, 'ย่างให้หอมๆ'),
    ],
    totalAmount: 160,
    status: 'PAID',
    createdAt: new Date('2026-03-12T10:00:00'),
    updatedAt: new Date('2026-03-12T10:25:00'),
    acceptedAt: new Date('2026-03-12T10:02:00'),
    preparedAt: new Date('2026-03-12T10:10:00'),
    readyAt: new Date('2026-03-12T10:20:00'),
    paidAt: new Date('2026-03-12T10:25:00'),
  },
  {
    id: 'order-004',
    queueNumber: 4,
    customer: customers[3],
    items: [
      createOrderItem('menu-1', 1),
      createOrderItem('menu-2', 2, 'เผ็ดน้อย'),
      createOrderItem('menu-3', 2),
      createOrderItem('menu-6', 2),
    ],
    totalAmount: 340,
    status: 'READY',
    paymentQrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=promptpay://0812345678/340',
    createdAt: new Date('2026-03-12T10:30:00'),
    updatedAt: new Date('2026-03-12T10:50:00'),
    acceptedAt: new Date('2026-03-12T10:32:00'),
    preparedAt: new Date('2026-03-12T10:40:00'),
    readyAt: new Date('2026-03-12T10:50:00'),
  },
  {
    id: 'order-005',
    queueNumber: 5,
    customer: customers[0],
    items: [
      createOrderItem('menu-7', 10),
      createOrderItem('menu-5', 3),
    ],
    totalAmount: 175,
    status: 'PREPARING',
    createdAt: new Date('2026-03-12T11:00:00'),
    updatedAt: new Date('2026-03-12T11:05:00'),
    acceptedAt: new Date('2026-03-12T11:02:00'),
    preparedAt: new Date('2026-03-12T11:05:00'),
  },
  {
    id: 'order-006',
    queueNumber: 6,
    customer: customers[1],
    items: [
      createOrderItem('menu-9', 2),
      createOrderItem('menu-6', 2),
    ],
    totalAmount: 200,
    status: 'ACCEPTED',
    createdAt: new Date('2026-03-12T11:15:00'),
    updatedAt: new Date('2026-03-12T11:17:00'),
    acceptedAt: new Date('2026-03-12T11:17:00'),
  },
  {
    id: 'order-007',
    queueNumber: 7,
    customer: customers[2],
    items: [
      createOrderItem('menu-1', 3),
      createOrderItem('menu-3', 6),
      createOrderItem('menu-2', 2),
      createOrderItem('menu-5', 4),
    ],
    totalAmount: 670,
    status: 'PENDING',
    createdAt: new Date('2026-03-12T11:30:00'),
    updatedAt: new Date('2026-03-12T11:30:00'),
  },
  {
    id: 'order-008',
    queueNumber: 8,
    customer: customers[3],
    items: [
      createOrderItem('menu-4', 2),
      createOrderItem('menu-3', 3),
    ],
    totalAmount: 205,
    status: 'PENDING',
    createdAt: new Date('2026-03-12T11:35:00'),
    updatedAt: new Date('2026-03-12T11:35:00'),
  },
]

// Daily Sales Data (last 7 days)
export const dailySalesData = [
  { date: '6 มี.ค.', sales: 3200, orders: 14 },
  { date: '7 มี.ค.', sales: 4800, orders: 21 },
  { date: '8 มี.ค.', sales: 2900, orders: 12 },
  { date: '9 มี.ค.', sales: 5600, orders: 24 },
  { date: '10 มี.ค.', sales: 6200, orders: 28 },
  { date: '11 มี.ค.', sales: 7100, orders: 32 },
  { date: '12 มี.ค.', sales: orders.filter(o => ['COMPLETED','PAID'].includes(o.status)).reduce((s,o)=>s+o.totalAmount,0), orders: orders.length },
]

// Queue State
export const queueState: QueueState = {
  currentQueue: 8,
  maxQueue: 20,
  activeQueues: orders
    .filter(o => !['COMPLETED', 'CANCELLED'].includes(o.status))
    .map(o => o.queueNumber),
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
