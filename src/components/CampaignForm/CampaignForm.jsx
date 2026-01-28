import { useState } from 'react'
import { CATEGORIES } from '../../data'
import styles from './CampaignForm.module.css'

export function CampaignForm({ onSubmit, onCancel }) {
  const [data, setData] = useState({
    name: '',
    category: 'clothes',
    deadline: '',
    description: '',
  })

  const handleSubmit = () => {
    if (!data.name.trim()) return
    onSubmit({
      id: Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
      status: 'open',
    })
  }

  return (
    <div className={styles.card}>
      <h4 className={styles.title}>🆕 เปิดรอบสั่งใหม่</h4>
      
      <div className={styles.categoryPicker}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={styles.categoryBtn}
            style={{
              backgroundColor: data.category === cat.id ? cat.color : '#f5f5f5',
              borderColor: data.category === cat.id ? cat.color : '#e0e0e0',
            }}
            onClick={() => setData({ ...data, category: cat.id })}
          >
            {cat.emoji} {cat.name}
          </button>
        ))}
      </div>

      <input
        className={styles.input}
        placeholder="ชื่อรอบสั่ง เช่น เสื้อปีใหม่ 2024"
        value={data.name}
        onChange={e => setData({ ...data, name: e.target.value })}
      />

      <input
        className={styles.input}
        type="date"
        placeholder="กำหนดปิดสั่ง"
        value={data.deadline}
        onChange={e => setData({ ...data, deadline: e.target.value })}
      />

      <textarea
        className={styles.textarea}
        placeholder="รายละเอียด (ถ้ามี)"
        value={data.description}
        onChange={e => setData({ ...data, description: e.target.value })}
      />

      <div className={styles.actions}>
        <button className={styles.cancelBtn} onClick={onCancel}>
          ยกเลิก
        </button>
        <button className={styles.submitBtn} onClick={handleSubmit}>
          เปิดรอบสั่ง
        </button>
      </div>
    </div>
  )
}
