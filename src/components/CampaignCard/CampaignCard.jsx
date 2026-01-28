import { CATEGORIES } from '../../data'
import styles from './CampaignCard.module.css'

export function CampaignCard({ campaign, orderCount, progress, onClick }) {
  const category = CATEGORIES.find(c => c.id === campaign.category)

  return (
    <div
      className={styles.card}
      style={{
        borderLeftColor: category?.color || '#ccc',
        opacity: campaign.status === 'closed' ? 0.7 : 1,
      }}
      onClick={onClick}
    >
      <div className={styles.header}>
        <span className={styles.emoji}>{category?.emoji}</span>
        <div className={styles.info}>
          <h4 className={styles.name}>{campaign.name}</h4>
          <span className={styles.meta}>
            {orderCount} รายการ
            {campaign.deadline && ` • ปิด ${new Date(campaign.deadline).toLocaleDateString('th-TH')}`}
          </span>
        </div>
        <span 
          className={styles.badge}
          style={{
            backgroundColor: campaign.status === 'open' ? '#d4edda' : '#f8d7da',
            color: campaign.status === 'open' ? '#155724' : '#721c24',
          }}
        >
          {campaign.status === 'open' ? 'เปิดรับ' : 'ปิดแล้ว'}
        </span>
      </div>

      {orderCount > 0 && (
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{
              width: `${progress}%`,
              backgroundColor: progress === 100 ? '#28a745' : category?.color,
            }}
          />
        </div>
      )}
      <span className={styles.progressText}>แจกแล้ว {progress}%</span>
    </div>
  )
}
