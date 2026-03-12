'use client'

import { create } from 'zustand'
import type { Order, MenuItem, OrderStatus, Customer, OrderItem, StoreSettings } from './types'
import { orders as initialOrders, menuItems as initialMenuItems, queueState as initialQueueState, customers } from './mock-data'

interface AppState {
  // Orders
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'queueNumber' | 'createdAt' | 'updatedAt'>) => Order
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  getOrdersByStatus: (status: OrderStatus | OrderStatus[]) => Order[]
  getActiveOrders: () => Order[]
  
  // Menu
  menuItems: MenuItem[]
  addMenuItem: (item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void
  deleteMenuItem: (id: string) => void
  toggleMenuAvailability: (id: string) => void
  
  // Queue
  currentQueue: number
  maxQueue: number
  getNextQueue: () => number
  isQueueFull: () => boolean
  getActiveQueueCount: () => number

  // Store Settings
  storeSettings: StoreSettings
  updateStoreSettings: (settings: Partial<StoreSettings>) => void
  
  // Customer ordering (for LINE OA simulation)
  cart: OrderItem[]
  selectedCustomer: Customer | null
  setSelectedCustomer: (customer: Customer | null) => void
  addToCart: (menuItem: MenuItem, quantity: number, note?: string) => void
  removeFromCart: (itemId: string) => void
  updateCartItemQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  submitOrder: () => Order | null
}

export const useAppStore = create<AppState>((set, get) => ({
  // Orders
  orders: initialOrders,
  
  addOrder: (orderData) => {
    const state = get()
    const newQueue = state.getNextQueue()
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      queueNumber: newQueue,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    set((state) => ({
      orders: [...state.orders, newOrder],
      currentQueue: newQueue,
    }))
    return newOrder
  },
  
  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((order) => {
        if (order.id !== orderId) return order
        
        const now = new Date()
        const updates: Partial<Order> = {
          status,
          updatedAt: now,
        }
        
        // Set timestamp based on status
        switch (status) {
          case 'ACCEPTED':
            updates.acceptedAt = now
            break
          case 'PREPARING':
            updates.preparedAt = now
            break
          case 'READY':
            updates.readyAt = now
            // Generate QR code for payment
            updates.paymentQrCode = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=promptpay://${get().storeSettings.promptPayId}/${order.totalAmount}`
            break
          case 'PAID':
            updates.paidAt = now
            break
          case 'COMPLETED':
            updates.completedAt = now
            break
        }
        
        return { ...order, ...updates }
      }),
    }))
  },
  
  getOrdersByStatus: (status) => {
    const statuses = Array.isArray(status) ? status : [status]
    return get().orders.filter((order) => statuses.includes(order.status))
  },
  
  getActiveOrders: () => {
    return get().orders.filter((order) => 
      !['COMPLETED', 'CANCELLED'].includes(order.status)
    )
  },
  
  // Menu
  menuItems: initialMenuItems,
  
  addMenuItem: (item) => {
    const newItem: MenuItem = {
      ...item,
      id: `menu-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    set((state) => ({
      menuItems: [...state.menuItems, newItem],
    }))
  },
  
  updateMenuItem: (id, updates) => {
    set((state) => ({
      menuItems: state.menuItems.map((item) =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date() }
          : item
      ),
    }))
  },
  
  deleteMenuItem: (id) => {
    set((state) => ({
      menuItems: state.menuItems.filter((item) => item.id !== id),
    }))
  },
  
  toggleMenuAvailability: (id) => {
    set((state) => ({
      menuItems: state.menuItems.map((item) =>
        item.id === id
          ? { ...item, isAvailable: !item.isAvailable, updatedAt: new Date() }
          : item
      ),
    }))
  },
  
  // Queue
  currentQueue: initialQueueState.currentQueue,
  maxQueue: initialQueueState.maxQueue,

  getNextQueue: () => {
    const state = get()
    const activeQueueNumbers = new Set(
      state.orders
        .filter(o => !['COMPLETED', 'CANCELLED'].includes(o.status))
        .map(o => o.queueNumber)
    )
    let next = state.currentQueue >= state.maxQueue ? 1 : state.currentQueue + 1
    let attempts = 0
    while (activeQueueNumbers.has(next) && attempts < state.maxQueue) {
      next = next >= state.maxQueue ? 1 : next + 1
      attempts++
    }
    return next
  },

  isQueueFull: () => {
    const state = get()
    const activeCount = state.orders.filter(
      o => !['COMPLETED', 'CANCELLED'].includes(o.status)
    ).length
    return activeCount >= state.maxQueue
  },

  getActiveQueueCount: () => {
    return get().orders.filter(
      o => !['COMPLETED', 'CANCELLED'].includes(o.status)
    ).length
  },

  // Store Settings
  storeSettings: {
    storeName: 'ร้านไก่ย่างป้าโด่ง',
    phone: '081-234-5678',
    address: 'หมู่บ้านสุขสันต์ ซอย 5',
    promptPayId: '081-234-5678',
    merchantId: '',
    apiKey: '',
    maxQueue: 20,
    notifyNewOrder: true,
    notifySound: true,
    notifyPayment: true,
    autoResetQueue: true,
    notifyQueueFull: true,
  },

  updateStoreSettings: (settings) => {
    set(state => ({
      storeSettings: { ...state.storeSettings, ...settings },
      ...(settings.maxQueue !== undefined ? { maxQueue: settings.maxQueue } : {}),
    }))
  },
  
  // Customer ordering
  cart: [],
  selectedCustomer: customers[0],
  
  setSelectedCustomer: (customer) => {
    set({ selectedCustomer: customer })
  },
  
  addToCart: (menuItem, quantity, note) => {
    const existingItem = get().cart.find(
      (item) => item.menuItem.id === menuItem.id && item.note === note
    )
    
    if (existingItem) {
      set((state) => ({
        cart: state.cart.map((item) =>
          item.id === existingItem.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                subtotal: (item.quantity + quantity) * item.menuItem.price,
              }
            : item
        ),
      }))
    } else {
      const newItem: OrderItem = {
        id: `cart-${Date.now()}`,
        menuItem,
        quantity,
        note,
        subtotal: menuItem.price * quantity,
      }
      set((state) => ({
        cart: [...state.cart, newItem],
      }))
    }
  },
  
  removeFromCart: (itemId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== itemId),
    }))
  },
  
  updateCartItemQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(itemId)
      return
    }
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === itemId
          ? { ...item, quantity, subtotal: quantity * item.menuItem.price }
          : item
      ),
    }))
  },
  
  clearCart: () => {
    set({ cart: [] })
  },
  
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + item.subtotal, 0)
  },
  
  submitOrder: () => {
    const { cart, selectedCustomer, addOrder, clearCart } = get()
    
    if (!selectedCustomer || cart.length === 0) return null
    
    const newOrder = addOrder({
      customer: selectedCustomer,
      items: cart,
      totalAmount: get().getCartTotal(),
      status: 'PENDING',
    })
    
    clearCart()
    return newOrder
  },
}))
