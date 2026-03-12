'use client'

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import type { Order, OrderStatus } from '@/lib/types'
import { ORDER_STATUS_LABELS } from '@/lib/types'
import { formatPrice, formatTime } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { 
  Clock, 
  ChefHat, 
  CheckCircle2, 
  CreditCard, 
  PackageCheck,
  XCircle,
  User
} from 'lucide-react'

interface OrderCardProps {
  order: Order
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void
}

const STATUS_CONFIG: Record<OrderStatus, {
  bar: string
  badge: string
  glow?: string
}> = {
  PENDING:   { bar: 'bg-amber-500',   badge: 'border-amber-500/40 bg-amber-500/10 text-amber-400',   glow: 'shadow-amber-500/10' },
  ACCEPTED:  { bar: 'bg-blue-500',    badge: 'border-blue-500/40 bg-blue-500/10 text-blue-400' },
  PREPARING: { bar: 'bg-violet-500',  badge: 'border-violet-500/40 bg-violet-500/10 text-violet-400' },
  READY:     { bar: 'bg-emerald-500', badge: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' },
  PAID:      { bar: 'bg-cyan-500',    badge: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400' },
  COMPLETED: { bar: 'bg-primary',     badge: 'border-primary/40 bg-primary/10 text-primary' },
  CANCELLED: { bar: 'bg-destructive', badge: 'border-destructive/40 bg-destructive/10 text-destructive' },
}

export function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const cfg = STATUS_CONFIG[order.status]

  const getNextAction = (): { label: string; status: OrderStatus; icon: React.ReactNode; variant: 'default' | 'outline' | 'destructive' } | null => {
    switch (order.status) {
      case 'PENDING':   return { label: 'รับออเดอร์',    status: 'ACCEPTED',  icon: <CheckCircle2 className="h-3.5 w-3.5" />, variant: 'default' }
      case 'ACCEPTED':  return { label: 'เริ่มเตรียม',    status: 'PREPARING', icon: <ChefHat className="h-3.5 w-3.5" />,      variant: 'default' }
      case 'PREPARING': return { label: 'อาหารพร้อม',   status: 'READY',     icon: <PackageCheck className="h-3.5 w-3.5" />,   variant: 'default' }
      case 'READY':     return { label: 'รอชำระเงิน',  status: 'PAID',      icon: <CreditCard className="h-3.5 w-3.5" />,     variant: 'outline' }
      case 'PAID':      return { label: 'เสร็จสิ้น',      status: 'COMPLETED', icon: <CheckCircle2 className="h-3.5 w-3.5" />,   variant: 'default' }
      default:          return null
    }
  }

  const nextAction = getNextAction()
  const canCancel = ['PENDING', 'ACCEPTED'].includes(order.status)

  return (
    <Card className={cn(
      'relative overflow-hidden border border-border/60 bg-card transition-all duration-200 hover:border-border',
      order.status === 'PENDING' && 'ring-1 ring-amber-500/30 shadow-lg shadow-amber-500/5'
    )}>
      {/* Status color bar */}
      <div className={cn('absolute left-0 top-0 h-full w-0.5', cfg.bar)} />

      <CardHeader className="pl-5 pb-3 pt-4 pr-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Queue number */}
            <div className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold',
              'bg-muted text-foreground'
            )}>
              #{order.queueNumber}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                  <AvatarImage src={order.customer.pictureUrl} />
                  <AvatarFallback><User className="h-3 w-3" /></AvatarFallback>
                </Avatar>
                <span className="text-sm font-semibold truncate">{order.customer.displayName}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <Clock className="h-3 w-3" />
                <span>{formatTime(order.createdAt)}</span>
              </div>
            </div>
          </div>
          <Badge variant="outline" className={cn('shrink-0 text-xs font-medium border', cfg.badge)}>
            {ORDER_STATUS_LABELS[order.status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="px-5 pb-3">
        {/* Order items */}
        <div className="space-y-1.5">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-muted-foreground">
                  {item.quantity}
                </span>
                <span className="truncate text-foreground/90">{item.menuItem.name}</span>
                {item.note && (
                  <span className="shrink-0 text-xs text-muted-foreground/70">· {item.note}</span>
                )}
              </div>
              <span className="shrink-0 text-xs text-muted-foreground ml-2">{formatPrice(item.subtotal)}</span>
            </div>
          ))}
        </div>

        <Separator className="my-3 opacity-50" />

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{order.items.length} รายการ</span>
          <span className="text-sm font-bold text-primary">{formatPrice(order.totalAmount)}</span>
        </div>

        {/* QR Code - when READY */}
        {order.paymentQrCode && order.status === 'READY' && (
          <div className="mt-3 flex flex-col items-center rounded-lg border border-border/50 bg-muted/30 p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">QR Code ชำระเงิน</p>
            <img
              src={order.paymentQrCode}
              alt="Payment QR"
              className="h-28 w-28 rounded-lg"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="gap-2 border-t border-border/50 px-5 py-3">
        {canCancel && (
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-3 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            onClick={() => onStatusChange(order.id, 'CANCELLED')}
          >
            <XCircle className="mr-1 h-3.5 w-3.5" />
            ยกเลิก
          </Button>
        )}
        {nextAction && (
          <Button
            variant={nextAction.variant}
            size="sm"
            className="h-8 flex-1 text-xs"
            onClick={() => onStatusChange(order.id, nextAction.status)}
          >
            {nextAction.icon}
            <span className="ml-1.5">{nextAction.label}</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
