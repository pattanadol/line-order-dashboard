'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { MenuItemDialog } from '@/components/dashboard/menu-item-dialog'
import type { MenuItem, MenuCategory } from '@/lib/types'
import { MENU_CATEGORY_LABELS } from '@/lib/types'
import { formatPrice } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Plus, MoreVertical, Pencil, Trash2, UtensilsCrossed } from 'lucide-react'
import { Empty } from '@/components/ui/empty'

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<'all' | MenuCategory>('all')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null)

  const menuItems = useAppStore((state) => state.menuItems)
  const addMenuItem = useAppStore((state) => state.addMenuItem)
  const updateMenuItem = useAppStore((state) => state.updateMenuItem)
  const deleteMenuItem = useAppStore((state) => state.deleteMenuItem)
  const toggleMenuAvailability = useAppStore((state) => state.toggleMenuAvailability)

  const handleSave = (data: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingItem) {
      updateMenuItem(editingItem.id, data)
    } else {
      addMenuItem(data)
    }
    setEditingItem(null)
  }

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item)
    setDialogOpen(true)
  }

  const handleDelete = () => {
    if (deletingItem) {
      deleteMenuItem(deletingItem.id)
      setDeletingItem(null)
      setDeleteDialogOpen(false)
    }
  }

  const handleAdd = () => {
    setEditingItem(null)
    setDialogOpen(true)
  }

  const filterItems = (tab: 'all' | MenuCategory) => {
    if (tab === 'all') return menuItems
    return menuItems.filter((item) => item.category === tab)
  }

  const tabItems = [
    { value: 'all' as const, label: 'ทั้งหมด' },
    ...Object.entries(MENU_CATEGORY_LABELS).map(([value, label]) => ({
      value: value as MenuCategory,
      label,
    })),
  ]

  const filteredItems = filterItems(activeTab)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">จัดการเมนู</h1>
          <p className="text-sm text-muted-foreground mt-0.5">เพิ่ม แก้ไข ลบ รายการอาหาร</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" />
          เพิ่มเมนูใหม่
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'all' | MenuCategory)}>
        <TabsList>
          {tabItems.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
              <Badge variant="secondary" className="ml-1.5">
                {filterItems(tab.value).length}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabItems.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-6">
            {filteredItems.length === 0 ? (
              <Empty
                icon={<UtensilsCrossed className="h-10 w-10" />}
                title="ไม่มีเมนู"
                description={`ไม่มีเมนูในหมวด "${tab.label}"`}
                action={
                  <Button onClick={handleAdd}>
                    <Plus className="mr-2 h-4 w-4" />
                    เพิ่มเมนูใหม่
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <Card
                    key={item.id}
                    className={cn(
                      'border-border/50 transition-all',
                      !item.isAvailable && 'opacity-60'
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{item.name}</h3>
                            <Badge variant="outline" className="text-xs">
                              {MENU_CATEGORY_LABELS[item.category]}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {item.description}
                          </p>
                          <p className="text-lg font-semibold text-primary">
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              แก้ไข
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive focus:text-destructive"
                              onClick={() => {
                                setDeletingItem(item)
                                setDeleteDialogOpen(true)
                              }}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              ลบ
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4">
                        <span className="text-sm text-muted-foreground">
                          {item.isAvailable ? 'พร้อมจำหน่าย' : 'ปิดจำหน่าย'}
                        </span>
                        <Switch
                          checked={item.isAvailable}
                          onCheckedChange={() => toggleMenuAvailability(item.id)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      <MenuItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editingItem}
        onSave={handleSave}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>ยืนยันการลบเมนู</AlertDialogTitle>
            <AlertDialogDescription>
              คุณต้องการลบเมนู "{deletingItem?.name}" หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              ลบเมนู
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
