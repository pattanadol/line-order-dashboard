// Order Status - วงจรชีวิตของออเดอร์
export type OrderStatus = 
  | 'PENDING'      // รอดำเนินการ - ระบบสร้างออเดอร์แล้วและรอร้านค้ารับ
  | 'ACCEPTED'     // รับแล้ว - ร้านค้ากดยืนยันรับออเดอร์แล้ว
  | 'PREPARING'    // กำลังเตรียม - ร้านค้ากำลังเตรียมอาหาร
  | 'READY'        // พร้อม - อาหารพร้อมแล้ว รอชำระเงิน
  | 'PAID'         // ชำระแล้ว - ลูกค้าชำระเงินเรียบร้อย
  | 'COMPLETED'    // เสร็จสิ้น - คำสั่งซื้อเสร็จสมบูรณ์
  | 'CANCELLED'    // ยกเลิก

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'รอดำเนินการ',
  ACCEPTED: 'รับแล้ว',
  PREPARING: 'กำลังเตรียม',
  READY: 'พร้อม',
  PAID: 'ชำระแล้ว',
  COMPLETED: 'เสร็จสิ้น',
  CANCELLED: 'ยกเลิก',
}

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  PENDING: '#f59e0b',     // amber
  ACCEPTED: '#3b82f6',    // blue
  PREPARING: '#8b5cf6',   // violet
  READY: '#10b981',       // emerald
  PAID: '#06b6d4',        // cyan
  COMPLETED: '#22c55e',   // green
  CANCELLED: '#ef4444',   // red
}

// Menu Category
export type MenuCategory = 'main' | 'appetizer' | 'drink' | 'dessert'

export const MENU_CATEGORY_LABELS: Record<MenuCategory, string> = {
  main: 'จานหลัก',
  appetizer: 'อาหารเรียกน้ำย่อย',
  drink: 'เครื่องดื่ม',
  dessert: 'ของหวาน',
}

// Menu Item
export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  imageUrl?: string
  isAvailable: boolean
  createdAt: Date
  updatedAt: Date
}

// Order Item
export interface OrderItem {
  id: string
  menuItem: MenuItem
  quantity: number
  note?: string
  subtotal: number
}

// Customer
export interface Customer {
  id: string
  lineUserId: string
  displayName: string
  pictureUrl?: string
  phone?: string
  address?: string
}

// Order
export interface Order {
  id: string
  queueNumber: number
  customer: Customer
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  paymentQrCode?: string
  createdAt: Date
  updatedAt: Date
  acceptedAt?: Date
  preparedAt?: Date
  readyAt?: Date
  paidAt?: Date
  completedAt?: Date
}

// Queue System
export interface QueueState {
  currentQueue: number
  maxQueue: number
  activeQueues: number[]
}

// Dashboard Stats
export interface DashboardStats {
  todayOrders: number
  todayRevenue: number
  pendingOrders: number
  completedOrders: number
  avgPrepTime: number // minutes
}

// Payment
export interface Payment {
  id: string
  orderId: string
  amount: number
  qrCodeUrl: string
  status: 'pending' | 'success' | 'failed'
  paidAt?: Date
}

export interface DailySalesData {
  date: string
  sales: number
  orders: number
}

// Store Settings
export interface StoreSettings {
  storeName: string
  phone: string
  address: string
  promptPayId: string
  merchantId: string
  apiKey: string
  maxQueue: number
  notifyNewOrder: boolean
  notifySound: boolean
  notifyPayment: boolean
  autoResetQueue: boolean
  notifyQueueFull: boolean
}
