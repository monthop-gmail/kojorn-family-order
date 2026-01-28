import styles from './OrderCard.module.css'

export function OrderCard({ order, member, onToggleDelivered, onDelete }) {
  return (
    <div 
      className={styles.card}
      style={{ backgroundColor: order.delivered ? '#f0fff4' : '#fff' }}
    >
      <div className={styles.main}>
        <div className={styles.headerRow}>
          <span className={styles.member}>
            {member.emoji} {member.name}
          </span>
          <button className={styles.deleteBtn} onClick={() => onDelete(order.id)}>
            ✕
          </button>
        </div>
        <div className={styles.details}>
          <span className={styles.item}>{order.item}</span>
          {order.size && <span className={styles.size}>({order.size})</span>}
          <span className={styles.qty}>x{order.quantity}</span>
        </div>
        {order.note && <span className={styles.note}>💬 {order.note}</span>}
      </div>
      <button
        className={styles.deliverBtn}
        style={{
          backgroundColor: order.delivered ? '#28a745' : '#e9ecef',
          color: order.delivered ? '#fff' : '#495057',
        }}
        onClick={() => onToggleDelivered(order.id)}
      >
        {order.delivered ? '✓ ได้รับแล้ว' : '○ ยังไม่ได้'}
      </button>
    </div>
  )
}
