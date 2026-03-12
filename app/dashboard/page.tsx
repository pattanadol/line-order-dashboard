'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppStore } from '@/lib/store'
import { formatPrice, dailySalesData } from '@/lib/mock-data'
import { ORDER_STATUS_LABELS } from '@/lib/types'
import { SalesChart } from '@/components/dashboard/sales-chart'
import { 
  ShoppingBag, 
  Banknote, 
  Clock, 
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  UtensilsCrossed,
  MessageSquare
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const STATUS_BADGE: Record<string, string> = {
  PENDING:   'border-amber-500/40 bg-amber-500/10 text-amber-400',
  ACCEPTED:  'border-blue-500/40 bg-blue-500/10 text-blue-400',
  PREPARING: 'border-violet-500/40 bg-violet-500/10 text-violet-400',
  READY:     'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  PAID:      'border-cyan-500/40 bg-cyan-500/10 text-cyan-400',
  COMPLETED: 'border-primary/40 bg-primary/10 text-primary',
  CANCELLED: 'border-destructive/40 bg-destructive/10 text-destructive',
}

export default function DashboardPage() {
  const orders = useAppStore((state) => state.orders)
  
  const todayOrders = orders.length
  const todayRevenue = orders
    .filter((o) => ['COMPLETED', 'PAID'].includes(o.status))
    .reduce((sum, o) => sum + o.totalAmount, 0)
  const pendingOrders = orders.filter((o) => o.status === 'PENDING').length
  const completedOrders = orders.filter((o) => o.status === 'COMPLETED').length
  
  const activeOrders = orders.filter((o) => 
    !['COMPLETED', 'CANCELLED'].includes(o.status)
  ).slice(0, 5)

  const stats = [
    {
      title: 'ออเดอร์วันนี้',
      value: todayOrders.toString(),
      sub: 'รายการทั้งหมด',
      icon: ShoppingBag,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
      bar: 'bg-blue-500',
    },
    {
      title: 'รายได้วันนี้',
      value: formatPrice(todayRevenue),
      sub: '+12% จากเมื่อวาน',
      trend: true,
      icon: Banknote,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-500/10',
      bar: 'bg-emerald-500',
    },
    {
      title: 'รอดำเนินการ',
      value: pendingOrders.toString(),
      sub: 'รอรับออเดอร์',
      icon: Clock,
      iconColor: 'text-amber-400',
      iconBg: 'bg-amber-500/10',
      bar: 'bg-amber-500',
    },
    {
      title: 'เสร็จสิ้น',
      value: completedOrders.toString(),
      sub: 'วันนี้',
      icon: CheckCircle2,
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
      bar: 'bg-primary',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">ภาพรวม</h1>
        <p className="text-sm text-muted-foreground mt-0.5">สรุปข้อมูลร้านค้าวันนี้</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="group relative overflow-hidden rounded-xl border border-border/60 bg-card p-5 transition-all duration-200 hover:border-border hover:shadow-xl hover:shadow-black/20"
          >
            <div className={cn('absolute left-0 top-0 h-full w-0.5', stat.bar)} />
            <div className="flex items-start justify-between pl-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{stat.title}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1">
                  {stat.trend && <TrendingUp className="h-3 w-3 text-emerald-400" />}
                  <span className={cn('text-xs', stat.trend ? 'text-emerald-400' : 'text-muted-foreground')}>
                    {stat.sub}
                  </span>
                </div>
              </div>
              <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', stat.iconBg)}>
                <stat.icon className={cn('h-5 w-5', stat.iconColor)} />
              </div>
            </div>
          </div>
        ))}
      </div>

    {/* Sales Chart */}
      <SalesChart data={dailySalesData} />

      {/* Active Orders */}
      <Card className="border-border/60 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border/40">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="text-base font-semibold">ออเดอร์กำลังดำเนินการ</CardTitle>
              <CardDescription className="text-xs">อัปเดตแบบเรียลไทม์</CardDescription>
            </div>
            {activeOrders.length > 0 && (
              <Badge variant="outline" className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-[10px] gap-1 px-2 py-0.5 uppercase font-semibold tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </Badge>
            )}
          </div>
          <Button asChild variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground hover:text-foreground">
            <Link href="/dashboard/orders">
              ดูทั้งหมด
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {activeOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">ไม่มีออเดอร์ที่รอดำเนินการ</p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {activeOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between px-6 py-3.5 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                      order.status === 'PENDING'
                        ? 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/25'
                        : 'bg-muted text-foreground'
                    )}>
                      #{order.queueNumber}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight">{order.customer.displayName}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} รายการ · {formatPrice(order.totalAmount)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className={cn('text-xs font-medium border', STATUS_BADGE[order.status])}
                    >
                      {ORDER_STATUS_LABELS[order.status]}
                    </Badge>
                    <Button asChild size="sm" variant="ghost" className="h-7 w-7 p-0">
                      <Link href="/dashboard/orders">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground/50">ทางลัดด่วน</p>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              href: '/dashboard/orders',
              icon: Clock,
              iconColor: 'text-amber-400',
              iconBg: 'bg-amber-500/10',
              label: 'จัดการออเดอร์',
              sub: 'รับและอัปเดตสถานะออเดอร์',
              badge: pendingOrders > 0 ? pendingOrders : null,
            },
            {
              href: '/dashboard/menu',
              icon: UtensilsCrossed,
              iconColor: 'text-primary',
              iconBg: 'bg-primary/10',
              label: 'จัดการเมนู',
              sub: 'เพิ่ม/แก้ไข/ลบ รายการอาหาร',
              badge: null,
            },
            {
              href: '/customer',
              icon: MessageSquare,
              iconColor: 'text-blue-400',
              iconBg: 'bg-blue-500/10',
              label: 'ทดสอบ LINE OA',
              sub: 'จำลองการสั่งอาหารของลูกค้า',
              badge: null,
            },
          ].map((action) => (
            <Link key={action.href} href={action.href}>
              <div className="group flex items-center gap-4 rounded-xl border border-border/60 bg-card p-4 transition-all duration-200 hover:border-border hover:bg-accent/20 hover:shadow-lg hover:shadow-black/10">
                <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', action.iconBg)}>
                  <action.icon className={cn('h-5 w-5', action.iconColor)} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{action.label}</p>
                    {action.badge && (
                      <Badge variant="destructive" className="h-5 min-w-5 rounded-full px-1.5 text-[10px]">{action.badge}</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{action.sub}</p>
                </div>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/30 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-muted-foreground/70" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
