'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Store, Bell, CreditCard, Clock, CheckCircle2 } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'

export default function SettingsPage() {
  const { storeSettings, updateStoreSettings, maxQueue, getActiveQueueCount } = useAppStore()

  // Store info state
  const [storeName, setStoreName] = useState(storeSettings.storeName)
  const [phone, setPhone] = useState(storeSettings.phone)
  const [address, setAddress] = useState(storeSettings.address)
  const [storeSaved, setStoreSaved] = useState(false)

  // Notification state
  const [notifyNewOrder, setNotifyNewOrder] = useState(storeSettings.notifyNewOrder)
  const [notifySound, setNotifySound] = useState(storeSettings.notifySound)
  const [notifyPayment, setNotifyPayment] = useState(storeSettings.notifyPayment)
  const [notifySaved, setNotifySaved] = useState(false)

  // Payment state
  const [merchantId, setMerchantId] = useState(storeSettings.merchantId)
  const [apiKey, setApiKey] = useState(storeSettings.apiKey)
  const [promptPayId, setPromptPayId] = useState(storeSettings.promptPayId)
  const [paymentSaved, setPaymentSaved] = useState(false)

  // Queue state
  const [maxQueueInput, setMaxQueueInput] = useState(storeSettings.maxQueue.toString())
  const [autoResetQueue, setAutoResetQueue] = useState(storeSettings.autoResetQueue)
  const [notifyQueueFull, setNotifyQueueFull] = useState(storeSettings.notifyQueueFull)
  const [queueSaved, setQueueSaved] = useState(false)
  const [queueError, setQueueError] = useState('')

  const showSaved = (setter: (v: boolean) => void) => {
    setter(true)
    setTimeout(() => setter(false), 2000)
  }

  const handleSaveStore = () => {
    updateStoreSettings({ storeName, phone, address })
    showSaved(setStoreSaved)
  }

  const handleSaveNotifications = () => {
    updateStoreSettings({ notifyNewOrder, notifySound, notifyPayment })
    showSaved(setNotifySaved)
  }

  const handleSavePayment = () => {
    updateStoreSettings({ merchantId, apiKey, promptPayId })
    showSaved(setPaymentSaved)
  }

  const handleSaveQueue = () => {
    const num = parseInt(maxQueueInput)
    if (isNaN(num) || num < 1 || num > 99) {
      setQueueError('จำนวนคิวต้องอยู่ระหว่าง 1-99')
      return
    }
    setQueueError('')
    updateStoreSettings({ maxQueue: num, autoResetQueue, notifyQueueFull })
    showSaved(setQueueSaved)
  }

  const activeQueueCount = getActiveQueueCount()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">ตั้งค่า</h1>
        <p className="text-sm text-muted-foreground mt-0.5">จัดการการตั้งค่าร้านค้าและระบบ</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Store Info */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-primary" />
              ข้อมูลร้านค้า
            </CardTitle>
            <CardDescription>ข้อมูลพื้นฐานของร้านค้า</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-4">
              <Field>
                <FieldLabel htmlFor="storeName">ชื่อร้าน</FieldLabel>
                <Input
                  id="storeName"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="phone">เบอร์โทรศัพท์</FieldLabel>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="address">ที่อยู่</FieldLabel>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Field>
              <Button className="w-full" onClick={handleSaveStore}>
                {storeSaved ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> บันทึกแล้ว
                  </span>
                ) : 'บันทึกข้อมูล'}
              </Button>
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              การแจ้งเตือน
            </CardTitle>
            <CardDescription>ตั้งค่าการแจ้งเตือนออเดอร์</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
              <div>
                <Label className="font-medium">แจ้งเตือนออเดอร์ใหม่</Label>
                <p className="text-sm text-muted-foreground">รับการแจ้งเตือนเมื่อมีออเดอร์ใหม่</p>
              </div>
              <Switch checked={notifyNewOrder} onCheckedChange={setNotifyNewOrder} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
              <div>
                <Label className="font-medium">เสียงแจ้งเตือน</Label>
                <p className="text-sm text-muted-foreground">เปิด/ปิดเสียงแจ้งเตือน</p>
              </div>
              <Switch checked={notifySound} onCheckedChange={setNotifySound} />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
              <div>
                <Label className="font-medium">แจ้งเตือนการชำระเงิน</Label>
                <p className="text-sm text-muted-foreground">รับการแจ้งเตือนเมื่อลูกค้าชำระเงิน</p>
              </div>
              <Switch checked={notifyPayment} onCheckedChange={setNotifyPayment} />
            </div>
            <Button className="w-full" onClick={handleSaveNotifications}>
              {notifySaved ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> บันทึกแล้ว
                </span>
              ) : 'บันทึกการตั้งค่า'}
            </Button>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              การชำระเงิน
            </CardTitle>
            <CardDescription>ตั้งค่า PaySolution Payment Gateway</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-4">
              <Field>
                <FieldLabel htmlFor="merchantId">Merchant ID</FieldLabel>
                <Input
                  id="merchantId"
                  value={merchantId}
                  onChange={(e) => setMerchantId(e.target.value)}
                  placeholder="กรอก Merchant ID"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="apiKey">API Key</FieldLabel>
                <Input
                  id="apiKey"
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="กรอก API Key"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="promptpay">PromptPay ID</FieldLabel>
                <Input
                  id="promptpay"
                  value={promptPayId}
                  onChange={(e) => setPromptPayId(e.target.value)}
                />
              </Field>
              <Button className="w-full" onClick={handleSavePayment}>
                {paymentSaved ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> บันทึกแล้ว
                  </span>
                ) : 'บันทึกการตั้งค่า'}
              </Button>
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Queue Settings */}
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  ระบบคิว
                </CardTitle>
                <CardDescription>ตั้งค่าระบบจัดการคิว</CardDescription>
              </div>
              <Badge
                variant="outline"
                className={activeQueueCount >= maxQueue
                  ? 'border-destructive/50 text-destructive bg-destructive/10'
                  : 'border-primary/50 text-primary bg-primary/10'}
              >
                {activeQueueCount}/{maxQueue} คิว
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field>
              <FieldLabel htmlFor="maxQueue">จำนวนคิวสูงสุด</FieldLabel>
              <Input
                id="maxQueue"
                type="number"
                value={maxQueueInput}
                onChange={(e) => { setMaxQueueInput(e.target.value); setQueueError('') }}
                min={1}
                max={99}
              />
              {queueError ? (
                <p className="text-xs text-destructive mt-1">{queueError}</p>
              ) : (
                <p className="text-xs text-muted-foreground mt-1">
                  เมื่อถึงคิวสูงสุด ระบบจะวนกลับไปคิวที่ 1
                </p>
              )}
            </Field>

            <Separator />

            <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
              <div>
                <Label className="font-medium">รีเซ็ตคิวอัตโนมัติ</Label>
                <p className="text-sm text-muted-foreground">รีเซ็ตคิวทุกวันเวลา 00:00 น.</p>
              </div>
              <Switch checked={autoResetQueue} onCheckedChange={setAutoResetQueue} />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
              <div>
                <Label className="font-medium">แจ้งเตือนคิวเต็ม</Label>
                <p className="text-sm text-muted-foreground">แจ้งลูกค้าเมื่อคิวเต็ม</p>
              </div>
              <Switch checked={notifyQueueFull} onCheckedChange={setNotifyQueueFull} />
            </div>

            <Button className="w-full" onClick={handleSaveQueue}>
              {queueSaved ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> บันทึกแล้ว
                </span>
              ) : 'บันทึกการตั้งค่า'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
