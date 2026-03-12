'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { 
  LayoutDashboard, 
  ClipboardList, 
  UtensilsCrossed, 
  History, 
  MessageSquare,
  Settings,
  LogOut,
  ChefHat
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/lib/store'

const menuItems = [
  {
    title: 'ภาพรวม',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    title: 'จัดการออเดอร์',
    icon: ClipboardList,
    href: '/dashboard/orders',
  },
  {
    title: 'จัดการเมนู',
    icon: UtensilsCrossed,
    href: '/dashboard/menu',
  },
  {
    title: 'ประวัติออเดอร์',
    icon: History,
    href: '/dashboard/history',
  },
]

const utilityItems = [
  {
    title: 'LINE OA (จำลอง)',
    icon: MessageSquare,
    href: '/customer',
  },
  {
    title: 'ตั้งค่า',
    icon: Settings,
    href: '/dashboard/settings',
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const storeName = useAppStore((s) => s.storeSettings.storeName)

  const isActive = (href: string) =>
    href === '/dashboard'
      ? pathname === '/dashboard'
      : pathname.startsWith(href)

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      {/* Header / Brand */}
      <SidebarHeader className="px-4 py-5">
        <Link href="/dashboard" className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30">
            <ChefHat className="h-5 w-5 text-primary-foreground" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-sidebar" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden overflow-hidden">
            <p className="truncate text-sm font-semibold leading-tight text-foreground">{storeName}</p>
            <p className="text-xs text-muted-foreground leading-tight">Merchant Dashboard</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main nav */}
        <SidebarGroup className="py-0">
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 group-data-[collapsible=icon]:hidden">
            เมนูหลัก
          </p>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={cn(
                        'relative h-9 rounded-lg transition-all duration-150',
                        active
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                      )}
                    >
                      <Link href={item.href}>
                        {active && (
                          <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />
                        )}
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span className="text-sm">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Utility nav */}
        <SidebarGroup className="py-0 mt-4">
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 group-data-[collapsible=icon]:hidden">
            เครื่องมือ
          </p>
          <SidebarGroupContent>
            <SidebarMenu>
              {utilityItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      className={cn(
                        'relative h-9 rounded-lg transition-all duration-150',
                        active
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                      )}
                    >
                      <Link href={item.href}>
                        {active && (
                          <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />
                        )}
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span className="text-sm">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4">
        <div className="border-t border-sidebar-border pt-3">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="ออกจากระบบ"
                className="h-9 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-150"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span className="text-sm">ออกจากระบบ</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
