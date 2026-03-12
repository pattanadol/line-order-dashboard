# LINE Order Dashboard

ระบบจัดการออเดอร์อาหารผ่าน LINE OA แบบจำลอง พร้อมแดชบอร์ดสำหรับร้านอาหาร

## ฟีเจอร์หลัก

- 🏪 **แดชบอร์ดร้านค้า** - ดูสถิติ จัดการออเดอร์ แก้ไขเมนู
- 📱 **LINE OA Simulator** - จำลองการสั่งอาหารของลูกค้าผ่าน LINE
- 🔄 **ระบบคิวอัจฉริยะ** - วนคิวอัตโนมัติ แจ้งเตือนเมื่อเต็ม
- 📊 **กราฟยอดขาย** - รายงานยอดขายรายวัน
- 🎨 **Light Theme** - ออกแบบสไตล์ Stripe/Linear

## เทคโนโลยี

- **Frontend**: Next.js 16 + TypeScript
- **UI**: shadcn/ui + Tailwind CSS v4
- **State**: Zustand
- **Charts**: Recharts

## วิธีรัน

1. **Clone โปรเจกต์**
   ```bash
   git clone <repository-url>
   cd line-order-dashboard
   ```

2. **ติดตั้ง dependencies**
   ```bash
   npm install
   ```

3. **รันโปรเจกต์**
   ```bash
   npm run dev
   ```

4. **เปิดเบราว์เซอร์** → [http://localhost:3000](http://localhost:3000)

## การใช้งาน

### แดชบอร์ด
- **หน้าภาพรวม** → สถิติร้าน + ออเดอร์ที่รอดำเนินการ
- **จัดการออเดอร์** → รับออเดอร์ เปลี่ยนสถานะ PENDING → ACCEPTED → PREPARING → READY → PAID → COMPLETED
- **จัดการเมนู** → เพิ่ม/แก้ไข/ลบรายการอาหาร
- **ประวัติออเดอร์** → ดูออเดอร์ที่เสร็จสิ้น/ยกเลิก
- **ตั้งค่า** → แก้ไขชื่อร้าน เบอร์โทร PromptPay ID จำนวนคิวสูงสุด

### LINE OA Simulator
- คลิก **"ทดสอบ LINE OA"** จากแดชบอร์ด
- เลือกลูกค้าจากดรอปดาวน์ (4 คนให้เลือก)
- สั่งอาหาร ใส่หมายเหตุ ตรวจสอบสถานะออเดอร์
- เมื่อร้านเปลี่ยนสถานะเป็น READY จะแสดง QR Code PromptPay

### การปรับแต่ง

**เปลี่ยนชื่อร้าน**: แก้ไขใน `lib/store.ts` บรรทัด `storeSettings`

```typescript
storeSettings: {
  storeName: 'ชื่อร้านของคุณ',  // เปลี่ยนตรงนี้
  phone: '081-234-5678',
  // ...
}
```

## สำคัญ

⚠️ **ข้อมูลทั้งหมดเป็น Mock Data** - รีเฟรชหน้าแล้วข้อมูลจะกลับสู่สถานะเริ่มต้น <br>
💡 **ไม่ต้องตั้งค่า Database** - ไม่มี backend ใช้ in-memory storage

## Build Production

```bash
npm run build
npm start
```

---

**Tech Stack**: Next.js 16 • TypeScript 5.7 • Zustand • shadcn/ui • Tailwind CSS v4 • Recharts