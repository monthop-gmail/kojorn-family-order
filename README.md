# 🏠 ครอบครัวโคจร - ระบบสั่งของ

Web App สำหรับครอบครัวใช้สั่งของต่างๆ เช่น เสื้อผ้า อาหาร ของใช้ และติดตามการแจกจ่าย

## Features

- 📋 **เปิดรอบสั่งของ** - แยกเป็นหมวด (เสื้อผ้า, อาหาร, ของใช้, ขนม)
- 👨‍👩‍👧‍👦 **จัดการสมาชิกครอบครัว** - เพิ่ม/ลบสมาชิกได้
- 📊 **สรุปยอดรวม** - รวมจำนวนที่ต้องผลิต/สั่งซื้อ
- ✓ **ติดตามการแจกจ่าย** - เช็คว่าใครได้รับแล้ว/ยังไม่ได้
- 💾 **ข้อมูลบันทึกอัตโนมัติ** - เก็บใน localStorage

## Development

### With Docker

```bash
docker-compose up
```

เปิด http://localhost:3000

### Without Docker

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header/
│   ├── MemberModal/
│   ├── CampaignCard/
│   ├── CampaignForm/
│   ├── OrderCard/
│   └── OrderForm/
├── hooks/               # Custom hooks
│   └── useStorage.js    # localStorage hook
├── data/                # Constants & demo data
│   ├── constants.js
│   └── demo.js
├── styles/              # Global styles
│   └── index.css
├── App.jsx              # Main app component
├── App.module.css
└── main.jsx             # Entry point
```

## Build for Production

```bash
npm run build
```

Output จะอยู่ใน `dist/`

## Deploy to Vercel

Push ไป GitHub แล้ว Vercel จะ auto deploy

## Tech Stack

- React 18
- Vite
- CSS Modules
- localStorage for persistence
