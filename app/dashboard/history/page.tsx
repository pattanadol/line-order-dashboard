'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Empty } from '@/components/ui/empty'
import type { Order, OrderStatus } from '@/lib/types'
import { ORDER_STATUS_LABELS } from '@/lib/types'
import { formatPrice, formatTime, formatDate } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Eye, History, User, CheckCircle2, XCircle } from 'lucide-react'

export default function HistoryPage() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const orders = useAppStore((state) => state.orders)

  // Filter only completed or cancelled orders
  const historyOrders = orders.filter((o) => 
    ['COMPLETED', 'CANCELLED'].includes(o.status)
  ).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const completedOrders = historyOrders.filter((o) => o.status === 'COMPLETED')
  const cancelledOrders = historyOrders.filter((o) => o.status === 'CANCELLED')
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0)

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'COMPLETED': return 'bg-primary/20 text-primary border-primary/30'
      case 'CANCELLED': return 'bg-destructive/20 text-destructive border-destructive/30'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">ประวัติออเดอร์</h1>
        <p className="text-sm text-muted-foreground mt-0.5">ดูประวัติคำสั่งซื้อที่เสร็จสิ้นหรือยกเลิก</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card p-5">
          <div className="absolute left-0 top-0 h-full w-0.5 bg-primary" />
          <div className="flex items-center justify-between pl-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">ออเดอร์สำเร็จ</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{completedOrders.length}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card p-5">
          <div className="absolute left-0 top-0 h-full w-0.5 bg-destructive" />
          <div className="flex items-center justify-between pl-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">ออเดอร์ยกเลิก</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{cancelledOrders.length}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
              <XCircle className="h-5 w-5 text-destructive" />
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card p-5">
          <div className="absolute left-0 top-0 h-full w-0.5 bg-emerald-500" />
          <div className="flex items-center justify-between pl-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">รายได้รวม</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{formatPrice(totalRevenue)}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
              <History className="h-5 w-5 text-emerald-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>รายการออเดอร์</CardTitle>
        </CardHeader>
        <CardContent>
          {historyOrders.length === 0 ? (
            <Empty
              icon={<History className="h-10 w-10" />}
              title="ไม่มีประวัติ"
              description="ยังไม่มีออเดอร์ที่เสร็จสิ้นหรือยกเลิก"
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">คิว</TableHead>
                  <TableHead>ลูกค้า</TableHead>
                  <TableHead>รายการ</TableHead>
                  <TableHead className="text-right">ยอดรวม</TableHead>
                  <TableHead>สถานะ</TableHead>
                  <TableHead>เวลา</TableHead>
                  <TableHead className="w-16"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {historyOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-medium">
                        {order.queueNumber}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={order.customer.pictureUrl} />
                          <AvatarFallback>
                            <User className="h-3 w-3" />
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{order.customer.displayName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {order.items.length} รายการ
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatPrice(order.totalAmount)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn('border', getStatusColor(order.status))}>
                        {ORDER_STATUS_LABELS[order.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatTime(order.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {selectedOrder?.queueNumber}
              </div>
              รายละเอียดออเดอร์
            </DialogTitle>
            <DialogDescription>
              {selectedOrder && formatDate(selectedOrder.createdAt)} - {selectedOrder && formatTime(selectedOrder.createdAt)}
            </DialogDescription>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedOrder.customer.pictureUrl} />
                  <AvatarFallback>
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedOrder.customer.displayName}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.customer.phone}</p>
                </div>
                <Badge variant="outline" className={cn('ml-auto border', getStatusColor(selectedOrder.status))}>
                  {ORDER_STATUS_LABELS[selectedOrder.status]}
                </Badge>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">รายการอาหาร</p>
                {selectedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-muted text-xs font-medium">
                        {item.quantity}
                      </span>
                      <span>{item.menuItem.name}</span>
                      {item.note && (
                        <span className="text-xs text-muted-foreground">({item.note})</span>
                      )}
                    </div>
                    <span className="text-muted-foreground">{formatPrice(item.subtotal)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex items-center justify-between font-medium">
                <span>รวมทั้งหมด</span>
                <span className="text-lg text-primary">{formatPrice(selectedOrder.totalAmount)}</span>
              </div>

              {selectedOrder.status === 'COMPLETED' && (
                <div className="space-y-2 rounded-lg bg-primary/5 p-3 text-sm">
                  <p className="font-medium text-primary">Timeline</p>
                  <div className="space-y-1 text-muted-foreground">
                    <p>สร้างออเดอร์: {formatTime(selectedOrder.createdAt)}</p>
                    {selectedOrder.acceptedAt && <p>รับออเดอร์: {formatTime(selectedOrder.acceptedAt)}</p>}
                    {selectedOrder.readyAt && <p>อาหารพร้อม: {formatTime(selectedOrder.readyAt)}</p>}
                    {selectedOrder.paidAt && <p>ชำระเงิน: {formatTime(selectedOrder.paidAt)}</p>}
                    {selectedOrder.completedAt && <p>เสร็จสิ้น: {formatTime(selectedOrder.completedAt)}</p>}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
