'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { OrderCard } from '@/components/dashboard/order-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import type { OrderStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Empty } from '@/components/ui/empty'
import { ClipboardList, Hash, AlertTriangle } from 'lucide-react'

type TabValue = 'all' | 'pending' | 'active' | 'ready'

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<TabValue>('all')
  const orders = useAppStore((state) => state.orders)
  const updateOrderStatus = useAppStore((state) => state.updateOrderStatus)
  const maxQueue = useAppStore((state) => state.maxQueue)
  const isQueueFull = useAppStore((state) => state.isQueueFull)
  const getActiveQueueCount = useAppStore((state) => state.getActiveQueueCount)

  const activeQueueCount = getActiveQueueCount()
  const queueFull = isQueueFull()
  const queuePercent = Math.round((activeQueueCount / maxQueue) * 100)

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus)
  }

  const filterOrders = (tab: TabValue) => {
    switch (tab) {
      case 'pending':
        return orders.filter((o) => o.status === 'PENDING')
      case 'active':
        return orders.filter((o) => ['ACCEPTED', 'PREPARING'].includes(o.status))
      case 'ready':
        return orders.filter((o) => ['READY', 'PAID'].includes(o.status))
      default:
        return orders.filter((o) => !['COMPLETED', 'CANCELLED'].includes(o.status))
    }
  }

  const getTabCount = (tab: TabValue) => filterOrders(tab).length

  const tabItems = [
    { value: 'all' as const, label: 'ทั้งหมด' },
    { value: 'pending' as const, label: 'รอรับ' },
    { value: 'active' as const, label: 'กำลังทำ' },
    { value: 'ready' as const, label: 'พร้อม/รอจ่าย' },
  ]

  const filteredOrders = filterOrders(activeTab)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">จัดการออเดอร์</h1>
          <p className="text-sm text-muted-foreground mt-0.5">รับออเดอร์และอัปเดตสถานะการเตรียมอาหาร</p>
        </div>
        {getTabCount('all') > 0 && (
          <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {getTabCount('all')} ออเดอร์กำลังดำเนินการ
          </Badge>
        )}
      </div>

      {/* Queue Status Bar */}
      <Card className={cn('border-border/50', queueFull && 'border-destructive/50 bg-destructive/5')}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">สถานะคิว</span>
              {queueFull && (
                <Badge variant="destructive" className="text-xs flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  คิวเต็ม
                </Badge>
              )}
            </div>
            <span className={cn(
              'text-sm font-semibold',
              queueFull ? 'text-destructive' : queuePercent >= 80 ? 'text-amber-500' : 'text-primary'
            )}>
              {activeQueueCount}/{maxQueue}
            </span>
          </div>
          <Progress
            value={queuePercent}
            className={cn(
              'h-2',
              queueFull ? '[&>div]:bg-destructive' : queuePercent >= 80 ? '[&>div]:bg-amber-500' : ''
            )}
          />
          <p className="text-xs text-muted-foreground mt-1.5">
            {queueFull
              ? 'คิวเต็มแล้ว — รอออเดอร์เสร็จสิ้นก่อนจึงจะรับคิวใหม่ได้'
              : `มีคิวว่างอีก ${maxQueue - activeQueueCount} คิว — คิววนเมื่อออเดอร์เสร็จสิ้น/ยกเลิกจะสามารถนำมาใช้ซ้ำได้`
            }
          </p>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabValue)}>
        <TabsList className="grid w-full max-w-lg grid-cols-4">
          {tabItems.map((tab) => (
            <TabsTrigger 
              key={tab.value} 
              value={tab.value}
              className="relative"
            >
              {tab.label}
              <Badge 
                variant="secondary"
                className={cn(
                  'ml-1.5 h-5 min-w-5 px-1.5 text-xs',
                  activeTab === tab.value && 'bg-primary text-primary-foreground'
                )}
              >
                {getTabCount(tab.value)}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabItems.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-6">
            {filteredOrders.length === 0 ? (
              <Empty
                icon={<ClipboardList className="h-10 w-10" />}
                title="ไม่มีออเดอร์"
                description={`ไม่มีออเดอร์ในหมวด "${tab.label}"`}
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredOrders
                  .sort((a, b) => {
                    // Pending orders first
                    if (a.status === 'PENDING' && b.status !== 'PENDING') return -1
                    if (a.status !== 'PENDING' && b.status === 'PENDING') return 1
                    // Then by queue number
                    return a.queueNumber - b.queueNumber
                  })
                  .map((order) => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={handleStatusChange}
                    />
                  ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
