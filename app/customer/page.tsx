'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { MenuItem, Order, OrderStatus } from '@/lib/types'
import { MENU_CATEGORY_LABELS, ORDER_STATUS_LABELS } from '@/lib/types'
import { formatPrice, customers } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  Send,
  ArrowLeft,
  UtensilsCrossed,
  Clock,
  CheckCircle2,
  ChefHat,
  Package,
  CreditCard,
  User,
  Store,
  MessageSquare,
  ChevronDown
} from 'lucide-react'
import Link from 'next/link'

type ViewState = 'menu' | 'cart' | 'order-status'

interface ChatMessage {
  id: string
  type: 'bot' | 'user' | 'system'
  content: string
  timestamp: Date
}

export default function CustomerPage() {
  const [view, setView] = useState<ViewState>('menu')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [itemNotes, setItemNotes] = useState<Record<string, string>>({})
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: 'สวัสดีค่ะ! ยินดีต้อนรับสู่ร้านไก่ย่างป้าโด่ง กดเลือกเมนูด้านล่างเพื่อสั่งอาหารได้เลยค่ะ',
      timestamp: new Date(),
    },
  ])

  const menuItems = useAppStore((state) => state.menuItems)
  const cart = useAppStore((state) => state.cart)
  const selectedCustomer = useAppStore((state) => state.selectedCustomer)
  const storeSettings = useAppStore((state) => state.storeSettings)
  const isQueueFull = useAppStore((state) => state.isQueueFull)
  const setSelectedCustomer = useAppStore((state) => state.setSelectedCustomer)
  const clearCart = useAppStore((state) => state.clearCart)
  const addToCart = useAppStore((state) => state.addToCart)
  const removeFromCart = useAppStore((state) => state.removeFromCart)
  const updateCartItemQuantity = useAppStore((state) => state.updateCartItemQuantity)
  const getCartTotal = useAppStore((state) => state.getCartTotal)
  const submitOrder = useAppStore((state) => state.submitOrder)
  const orders = useAppStore((state) => state.orders)

  // Watch for order status changes
  useEffect(() => {
    if (currentOrder) {
      const updatedOrder = orders.find((o) => o.id === currentOrder.id)
      if (updatedOrder && updatedOrder.status !== currentOrder.status) {
        setCurrentOrder(updatedOrder)
        
        // Add status update message
        const statusMessages: Record<OrderStatus, string> = {
          PENDING: 'กำลังรอร้านค้ารับออเดอร์...',
          ACCEPTED: 'ร้านค้ารับออเดอร์แล้วค่ะ! กำลังเตรียมอาหาร',
          PREPARING: 'กำลังเตรียมอาหารอยู่ค่ะ กรุณารอสักครู่',
          READY: 'อาหารพร้อมแล้วค่ะ! กรุณาสแกน QR Code เพื่อชำระเงิน',
          PAID: 'ชำระเงินเรียบร้อยแล้วค่ะ ขอบคุณที่ใช้บริการ!',
          COMPLETED: 'ออเดอร์เสร็จสมบูรณ์ ขอบคุณที่ใช้บริการค่ะ!',
          CANCELLED: 'ออเดอร์ถูกยกเลิก',
        }

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: 'system',
            content: statusMessages[updatedOrder.status],
            timestamp: new Date(),
          },
        ])
      }
    }
  }, [orders, currentOrder])

  const availableMenuItems = menuItems.filter((item) => item.isAvailable)
  const filteredMenuItems = selectedCategory === 'all'
    ? availableMenuItems
    : availableMenuItems.filter((item) => item.category === selectedCategory)

  const handleAddToCart = (item: MenuItem) => {
    const note = itemNotes[item.id] || undefined
    addToCart(item, 1, note)
    setItemNotes((prev) => ({ ...prev, [item.id]: '' }))

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        type: 'user',
        content: `เพิ่ม ${item.name} ลงตะกร้า${note ? ` (${note})` : ''}`,
        timestamp: new Date(),
      },
    ])
  }

  const handleSubmitOrder = () => {
    if (isQueueFull()) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'system',
          content: 'ขออภัยค่ะ คิวเต็มแล้ว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง',
          timestamp: new Date(),
        },
      ])
      return
    }
    const order = submitOrder()
    if (order) {
      setCurrentOrder(order)
      setView('order-status')

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'user',
          content: 'ยืนยันสั่งอาหาร',
          timestamp: new Date(),
        },
        {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          content: `ขอบคุณค่ะ! ออเดอร์ของคุณคือคิวที่ ${order.queueNumber} รวมเป็นเงิน ${formatPrice(order.totalAmount)} กำลังรอร้านค้ารับออเดอร์...`,
          timestamp: new Date(),
        },
      ])
    }
  }

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return <Clock className="h-5 w-5 text-amber-500" />
      case 'ACCEPTED': return <CheckCircle2 className="h-5 w-5 text-blue-500" />
      case 'PREPARING': return <ChefHat className="h-5 w-5 text-violet-500" />
      case 'READY': return <Package className="h-5 w-5 text-emerald-500" />
      case 'PAID': return <CreditCard className="h-5 w-5 text-cyan-500" />
      case 'COMPLETED': return <CheckCircle2 className="h-5 w-5 text-primary" />
      default: return <Clock className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return 'border-amber-500 bg-amber-500/10'
      case 'ACCEPTED': return 'border-blue-500 bg-blue-500/10'
      case 'PREPARING': return 'border-violet-500 bg-violet-500/10'
      case 'READY': return 'border-emerald-500 bg-emerald-500/10'
      case 'PAID': return 'border-cyan-500 bg-cyan-500/10'
      case 'COMPLETED': return 'border-primary bg-primary/10'
      default: return 'border-muted bg-muted/10'
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#7cac8c]">
      {/* LINE-style Header */}
      <header className="sticky top-0 z-50 bg-[#00b900] px-4 py-3 text-white">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="rounded-full p-1 hover:bg-white/10">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <Avatar className="h-10 w-10 border-2 border-white/20">
              <AvatarFallback className="bg-white/20">
                <Store className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{storeSettings.storeName}</p>
              <p className="text-xs text-white/80">LINE OA Simulator</p>
            </div>
          </div>
          {cart.length > 0 && view !== 'cart' && (
            <Button
              size="sm"
              variant="secondary"
              className="gap-1"
              onClick={() => setView('cart')}
            >
              <ShoppingCart className="h-4 w-4" />
              {cart.length}
            </Button>
          )}
        </div>
      </header>

      {/* Chat Area */}
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-md space-y-4 p-4">
          {/* Messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex',
                msg.type === 'user' ? 'justify-end' : 'justify-start',
                msg.type === 'system' && 'justify-center'
              )}
            >
              {msg.type === 'system' ? (
                <div className="rounded-full bg-black/20 px-4 py-1 text-xs text-white">
                  {msg.content}
                </div>
              ) : (
                <div
                  className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-2',
                    msg.type === 'user'
                      ? 'bg-[#00b900] text-white rounded-br-none'
                      : 'bg-white text-foreground rounded-bl-none shadow-sm'
                  )}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              )}
            </div>
          ))}

          {/* Content Card based on view */}
          {view === 'menu' && (
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <UtensilsCrossed className="h-5 w-5 text-primary" />
                  เมนูอาหาร
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                  <TabsList className="w-full">
                    <TabsTrigger value="all" className="flex-1 text-xs">ทั้งหมด</TabsTrigger>
                    <TabsTrigger value="main" className="flex-1 text-xs">จานหลัก</TabsTrigger>
                    <TabsTrigger value="appetizer" className="flex-1 text-xs">เรียกน้ำย่อย</TabsTrigger>
                    <TabsTrigger value="drink" className="flex-1 text-xs">เครื่องดื่ม</TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="space-y-3">
                  {filteredMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border border-border/50 p-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{item.name}</p>
                          <Badge variant="outline" className="text-xs">
                            {MENU_CATEGORY_LABELS[item.category]}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {item.description}
                        </p>
                        <p className="mt-1 font-semibold text-primary">
                          {formatPrice(item.price)}
                        </p>
                        <Input
                          placeholder="หมายเหตุ (ไม่บังคับ)"
                          className="mt-2 h-8 text-xs"
                          value={itemNotes[item.id] || ''}
                          onChange={(e) => setItemNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        />
                      </div>
                      <Button
                        size="icon"
                        className="h-10 w-10 rounded-full"
                        onClick={() => handleAddToCart(item)}
                      >
                        <Plus className="h-5 w-5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
              {cart.length > 0 && (
                <CardFooter className="border-t pt-4">
                  <Button className="w-full" onClick={() => setView('cart')}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    ดูตะกร้า ({cart.length} รายการ)
                  </Button>
                </CardFooter>
              )}
            </Card>
          )}

          {view === 'cart' && (
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                    ตะกร้าสินค้า
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setView('menu')}>
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    กลับ
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground">
                    <ShoppingCart className="mx-auto h-12 w-12 opacity-50" />
                    <p className="mt-2">ตะกร้าว่างเปล่า</p>
                  </div>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-lg border border-border/50 p-3"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{item.menuItem.name}</p>
                          {item.note && (
                            <p className="text-xs text-muted-foreground">({item.note})</p>
                          )}
                          <p className="text-sm text-primary">{formatPrice(item.subtotal)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <Separator />

                    <div className="flex items-center justify-between text-lg font-semibold">
                      <span>รวมทั้งหมด</span>
                      <span className="text-primary">{formatPrice(getCartTotal())}</span>
                    </div>
                  </>
                )}
              </CardContent>
              {cart.length > 0 && (
                <CardFooter className="border-t pt-4">
                  <Button className="w-full" onClick={handleSubmitOrder}>
                    <Send className="mr-2 h-4 w-4" />
                    ยืนยันสั่งอาหาร
                  </Button>
                </CardFooter>
              )}
            </Card>
          )}

          {view === 'order-status' && currentOrder && (
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  สถานะออเดอร์
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Queue Number */}
                <div className={cn(
                  'flex flex-col items-center rounded-xl border-2 p-6',
                  getStatusColor(currentOrder.status)
                )}>
                  <p className="text-sm text-muted-foreground">หมายเลขคิว</p>
                  <p className="text-5xl font-bold text-foreground">{currentOrder.queueNumber}</p>
                  <div className="mt-3 flex items-center gap-2">
                    {getStatusIcon(currentOrder.status)}
                    <Badge variant="outline">{ORDER_STATUS_LABELS[currentOrder.status]}</Badge>
                  </div>
                </div>

                {/* Order Items */}
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="mb-2 text-sm font-medium">รายการอาหาร</p>
                  {currentOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span>{item.quantity}x {item.menuItem.name}</span>
                      <span className="text-muted-foreground">{formatPrice(item.subtotal)}</span>
                    </div>
                  ))}
                  <Separator className="my-2" />
                  <div className="flex items-center justify-between font-medium">
                    <span>รวม</span>
                    <span className="text-primary">{formatPrice(currentOrder.totalAmount)}</span>
                  </div>
                </div>

                {/* QR Code for Payment */}
                {currentOrder.status === 'READY' && currentOrder.paymentQrCode && (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 text-center">
                    <p className="mb-2 font-medium text-emerald-600">กรุณาสแกน QR Code เพื่อชำระเงิน</p>
                    <img
                      src={currentOrder.paymentQrCode}
                      alt="Payment QR Code"
                      className="mx-auto h-40 w-40 rounded-lg"
                    />
                    <p className="mt-2 text-sm text-muted-foreground">
                      ยอดชำระ: {formatPrice(currentOrder.totalAmount)}
                    </p>
                  </div>
                )}

                {/* Completion Message */}
                {currentOrder.status === 'COMPLETED' && (
                  <div className="rounded-lg bg-primary/10 p-4 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
                    <p className="mt-2 font-medium">ขอบคุณที่ใช้บริการค่ะ!</p>
                    <p className="text-sm text-muted-foreground">หวังว่าจะได้พบกันอีกนะคะ</p>
                  </div>
                )}
              </CardContent>
              {['COMPLETED', 'CANCELLED'].includes(currentOrder.status) && (
                <CardFooter className="border-t pt-4">
                  <Button
                    className="w-full"
                    onClick={() => {
                      setCurrentOrder(null)
                      setView('menu')
                    }}
                  >
                    สั่งอาหารอีกครั้ง
                  </Button>
                </CardFooter>
              )}
            </Card>
          )}
        </div>
      </ScrollArea>

      {/* Customer Info Footer — with switcher */}
      <footer className="border-t border-white/20 bg-white/10 px-4 py-2">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-full px-2 py-1 transition hover:bg-white/10">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={selectedCustomer?.pictureUrl} />
                  <AvatarFallback><User className="h-3 w-3" /></AvatarFallback>
                </Avatar>
                <span className="text-sm text-white">{selectedCustomer?.displayName}</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/70" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52 mb-1">
              <DropdownMenuLabel className="text-xs text-muted-foreground">เลือกลูกค้า (จำลอง)</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {customers.map((c) => (
                <DropdownMenuItem
                  key={c.id}
                  className="gap-2 cursor-pointer"
                  onClick={() => {
                    setSelectedCustomer(c)
                    clearCart()
                    setCurrentOrder(null)
                    setView('menu')
                    setMessages([{ id: '1', type: 'bot', content: `สวัสดีค่ะ ${c.displayName}! ยินดีต้อนรับสู่ ${storeSettings.storeName} กดเลือกเมนูด้านล่างเพื่อสั่งอาหารได้เลยค่ะ`, timestamp: new Date() }])
                  }}
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={c.pictureUrl} />
                    <AvatarFallback><User className="h-3 w-3" /></AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{c.displayName}</span>
                  {selectedCustomer?.id === c.id && <span className="ml-auto text-xs text-primary">●</span>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span className="text-xs text-white/70">จำลองการใช้งาน LINE OA</span>
        </div>
      </footer>
    </div>
  )
}
