import { useState } from 'react'
import styles from './OrderForm.module.css'

export function OrderForm({ members, campaignId, onSubmit, onCancel }) {
  const [data, setData] = useState({
    memberId: '',
    item: '',
    size: '',
    quantity: 1,
    note: '',
  })

  const handleSubmit = () => {
    if (!data.memberId || !data.item.trim()) return
    onSubmit({
      id: Date.now(),
      campaignId,
      ...data,
      delivered: false,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div className={styles.card}>
      <h4 className={styles.title}>📝 เพิ่มรายการ</h4>

      <select
        className={styles.select}
        value={data.memberId}
        onChange={e => setData({ ...data, memberId: e.target.value })}
      >
        <option value="">-- เลือกคนสั่ง --</option>
        {members.map(member => (
          <option key={member.id} value={member.id}>
            {member.emoji} {member.name}
          </option>
        ))}
      </select>

      <input
        className={styles.input}
        placeholder="ชื่อของ เช่น เสื้อยืดสีดำ"
        value={data.item}
        onChange={e => setData({ ...data, item: e.target.value })}
      />

      <div className={styles.row}>
        <input
          className={styles.input}
          style={{ flex: 1 }}
          placeholder="ไซส์ (ถ้ามี)"
          value={data.size}
          onChange={e => setData({ ...data, size: e.target.value })}
        />
        <input
          className={styles.input}
          style={{ width: 80 }}
          type="number"
          min="1"
          placeholder="จำนวน"
          value={data.quantity}
          onChange={e => setData({ ...data, quantity: parseInt(e.target.value) || 1 })}
        />
      </div>

      <input
        className={styles.input}
        placeholder="หมายเหตุ (ถ้ามี)"
        value={data.note}
        onChange={e => setData({ ...data, note: e.target.value })}
      />

      <div className={styles.actions}>
        <button className={styles.cancelBtn} onClick={onCancel}>
          ยกเลิก
        </button>
        <button className={styles.submitBtn} onClick={handleSubmit}>
          เพิ่มรายการ
        </button>
      </div>
    </div>
  )
}
