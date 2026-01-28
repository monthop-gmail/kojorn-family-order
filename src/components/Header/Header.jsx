import styles from './Header.module.css'

export function Header({ onLogoClick, onMemberClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h1 className={styles.logo} onClick={onLogoClick}>
          🏠 ครอบครัวโคจร
        </h1>
        <button className={styles.memberBtn} onClick={onMemberClick}>
          👨‍👩‍👧‍👦
        </button>
      </div>
    </header>
  )
}
