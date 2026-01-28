export const DEMO_CAMPAIGNS = [
  {
    id: 1001,
    name: 'เสื้อตรุษจีน 2569 🧧',
    category: 'clothes',
    deadline: '2025-01-25',
    description: 'สั่งเสื้อสีแดงใส่รับตรุษจีนปีมะเส็ง ไซส์ S/M/L/XL ราคาตัวละ 350 บาท',
    createdAt: '2025-01-10T10:00:00.000Z',
    status: 'open',
  },
  {
    id: 1002,
    name: 'กินข้าวร้านอาหารจีน 🥢',
    category: 'food',
    deadline: '2025-01-29',
    description: 'รวมตัวกินข้าวฉลองตรุษจีน ที่ร้านฮั่วเซ่งฮง วันที่ 29 ม.ค. เย็น 6 โมง',
    createdAt: '2025-01-15T14:00:00.000Z',
    status: 'open',
  },
]

export const DEMO_ORDERS = [
  // เสื้อตรุษจีน
  { id: 2001, campaignId: 1001, memberId: '1', item: 'เสื้อโปโลสีแดง', size: 'L', quantity: 1, note: '', delivered: false, createdAt: '2025-01-11T09:00:00.000Z' },
  { id: 2002, campaignId: 1001, memberId: '2', item: 'เสื้อโปโลสีแดง', size: 'M', quantity: 1, note: '', delivered: false, createdAt: '2025-01-11T09:05:00.000Z' },
  { id: 2003, campaignId: 1001, memberId: '3', item: 'เสื้อโปโลสีแดง', size: 'S', quantity: 1, note: 'ขอปักชื่อด้วย', delivered: false, createdAt: '2025-01-11T10:00:00.000Z' },
  { id: 2004, campaignId: 1001, memberId: '4', item: 'เสื้อยืดสีแดง', size: 'XS', quantity: 1, note: 'ไซส์เด็ก 4 ขวบ', delivered: false, createdAt: '2025-01-11T10:30:00.000Z' },
  { id: 2005, campaignId: 1001, memberId: '5', item: 'เสื้อโปโลสีแดง', size: 'XL', quantity: 1, note: '', delivered: true, createdAt: '2025-01-12T08:00:00.000Z' },
  { id: 2006, campaignId: 1001, memberId: '6', item: 'เสื้อโปโลสีแดง', size: 'M', quantity: 1, note: '', delivered: true, createdAt: '2025-01-12T08:05:00.000Z' },
  
  // กินข้าว
  { id: 2011, campaignId: 1002, memberId: '1', item: 'เป็ดย่าง', size: '', quantity: 1, note: 'ชอบหนังกรอบ', delivered: false, createdAt: '2025-01-16T12:00:00.000Z' },
  { id: 2012, campaignId: 1002, memberId: '2', item: 'ข้าวผัดปู', size: '', quantity: 1, note: '', delivered: false, createdAt: '2025-01-16T12:05:00.000Z' },
  { id: 2013, campaignId: 1002, memberId: '3', item: 'บะหมี่หมูแดง', size: '', quantity: 1, note: 'ไม่เอาผัก', delivered: false, createdAt: '2025-01-16T14:00:00.000Z' },
  { id: 2014, campaignId: 1002, memberId: '4', item: 'ข้าวหมูแดง', size: 'จานเล็ก', quantity: 1, note: '', delivered: false, createdAt: '2025-01-16T14:30:00.000Z' },
  { id: 2015, campaignId: 1002, memberId: '5', item: 'ข้าวต้มปลา', size: '', quantity: 1, note: 'น้ำซุปเยอะๆ', delivered: false, createdAt: '2025-01-17T09:00:00.000Z' },
  { id: 2016, campaignId: 1002, memberId: '6', item: 'ก๋วยเตี๋ยวหมูตุ๋น', size: '', quantity: 1, note: 'เส้นเล็ก', delivered: false, createdAt: '2025-01-17T09:05:00.000Z' },
  { id: 2017, campaignId: 1002, memberId: '1', item: 'เบียร์สิงห์', size: '', quantity: 2, note: '', delivered: false, createdAt: '2025-01-17T10:00:00.000Z' },
  { id: 2018, campaignId: 1002, memberId: '2', item: 'น้ำมะพร้าว', size: '', quantity: 3, note: 'สำหรับเด็กด้วย', delivered: false, createdAt: '2025-01-17T10:05:00.000Z' },
]
