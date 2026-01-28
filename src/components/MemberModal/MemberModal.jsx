import { useState } from 'react'
import { EMOJI_OPTIONS } from '../../data'
import styles from './MemberModal.module.css'

export function MemberModal({ members, onClose, onAdd, onRemove }) {
  const [newMember, setNewMember] = useState({ name: '', emoji: '👤' })

  const handleAdd = () => {
    if (!newMember.name.trim()) return
    onAdd({ id: Date.now(), ...newMember })
    setNewMember({ name: '', emoji: '👤' })
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.title}>👨‍👩‍👧‍👦 สมาชิกครอบครัว</h2>
        
        <div className={styles.memberList}>
          {members.map(member => (
            <div key={member.id} className={styles.memberItem}>
              <span className={styles.memberInfo}>
                <span className={styles.emoji}>{member.emoji}</span>
                {member.name}
              </span>
              <button 
                className={styles.removeBtn}
                onClick={() => onRemove(member.id)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className={styles.addForm}>
          <select
            className={styles.emojiSelect}
            value={newMember.emoji}
            onChange={e => setNewMember({ ...newMember, emoji: e.target.value })}
          >
            {EMOJI_OPTIONS.map(e => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
          <input
            className={styles.input}
            placeholder="ชื่อสมาชิก..."
            value={newMember.name}
            onChange={e => setNewMember({ ...newMember, name: e.target.value })}
            onKeyPress={handleKeyPress}
          />
          <button className={styles.addBtn} onClick={handleAdd}>+</button>
        </div>

        <button className={styles.closeBtn} onClick={onClose}>
          ปิด
        </button>
      </div>
    </div>
  )
}
