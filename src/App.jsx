import { useState } from 'react'
import { useStorage } from './hooks'
import { 
  Header, 
  MemberModal, 
  CampaignCard, 
  CampaignForm,
  OrderCard,
  OrderForm 
} from './components'
import { 
  CATEGORIES, 
  DEFAULT_MEMBERS, 
  DEMO_CAMPAIGNS, 
  DEMO_ORDERS 
} from './data'
import styles from './App.module.css'

export default function App() {
  // Data state with localStorage persistence
  const [orders, setOrders] = useStorage('kojorn-orders', DEMO_ORDERS)
  const [campaigns, setCampaigns] = useStorage('kojorn-campaigns', DEMO_CAMPAIGNS)
  const [familyMembers, setFamilyMembers] = useStorage('kojorn-members', DEFAULT_MEMBERS)

  // UI state
  const [view, setView] = useState('home')
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [showNewCampaign, setShowNewCampaign] = useState(false)
  const [showNewOrder, setShowNewOrder] = useState(false)
  const [showMemberModal, setShowMemberModal] = useState(false)

  // Campaign actions
  const addCampaign = (campaign) => {
    setCampaigns([campaign, ...campaigns])
    setShowNewCampaign(false)
  }

  const closeCampaign = (campaignId) => {
    setCampaigns(campaigns.map(c =>
      c.id === campaignId ? { ...c, status: 'closed' } : c
    ))
    if (selectedCampaign?.id === campaignId) {
      setSelectedCampaign({ ...selectedCampaign, status: 'closed' })
    }
  }

  const deleteCampaign = (campaignId) => {
    if (!confirm('ลบรอบสั่งนี้?')) return
    setCampaigns(campaigns.filter(c => c.id !== campaignId))
    setOrders(orders.filter(o => o.campaignId !== campaignId))
    setSelectedCampaign(null)
    setView('home')
  }

  // Order actions
  const addOrder = (order) => {
    setOrders([order, ...orders])
    setShowNewOrder(false)
  }

  const toggleDelivered = (orderId) => {
    setOrders(orders.map(o =>
      o.id === orderId ? { ...o, delivered: !o.delivered } : o
    ))
  }

  const deleteOrder = (orderId) => {
    if (!confirm('ลบรายการนี้?')) return
    setOrders(orders.filter(o => o.id !== orderId))
  }

  // Member actions
  const addMember = (member) => {
    setFamilyMembers([...familyMembers, member])
  }

  const removeMember = (memberId) => {
    if (!confirm('ลบสมาชิกนี้?')) return
    setFamilyMembers(familyMembers.filter(m => m.id !== memberId))
  }

  // Helpers
  const getCampaignOrders = (campaignId) =>
    orders.filter(o => o.campaignId === campaignId)

  const getSummary = (campaignId) => {
    const campaignOrders = getCampaignOrders(campaignId)
    const summary = {}
    campaignOrders.forEach(order => {
      const key = `${order.item}${order.size ? ` (${order.size})` : ''}`
      summary[key] = (summary[key] || 0) + order.quantity
    })
    return summary
  }

  const getDeliveryProgress = (campaignId) => {
    const campaignOrders = getCampaignOrders(campaignId)
    if (campaignOrders.length === 0) return 0
    return Math.round(
      (campaignOrders.filter(o => o.delivered).length / campaignOrders.length) * 100
    )
  }

  const getMemberById = (id) =>
    familyMembers.find(m => m.id === parseInt(id)) || { name: 'ไม่ระบุ', emoji: '❓' }

  const goHome = () => {
    setView('home')
    setSelectedCampaign(null)
  }

  const selectCampaign = (campaign) => {
    setSelectedCampaign(campaign)
    setView('campaign')
  }

  return (
    <div className={styles.container}>
      <Header 
        onLogoClick={goHome}
        onMemberClick={() => setShowMemberModal(true)}
      />

      {showMemberModal && (
        <MemberModal
          members={familyMembers}
          onClose={() => setShowMemberModal(false)}
          onAdd={addMember}
          onRemove={removeMember}
        />
      )}

      <main className={styles.main}>
        {/* Home View */}
        {view === 'home' && (
          <div>
            <div className={styles.welcomeCard}>
              <h2 className={styles.welcomeTitle}>สวัสดี! 👋</h2>
              <p className={styles.welcomeText}>สั่งของกันเถอะ</p>
            </div>

            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>📋 รอบสั่งของ</h3>
                <button 
                  className={styles.newBtn}
                  onClick={() => setShowNewCampaign(true)}
                >
                  + เปิดรอบใหม่
                </button>
              </div>

              {showNewCampaign && (
                <CampaignForm
                  onSubmit={addCampaign}
                  onCancel={() => setShowNewCampaign(false)}
                />
              )}

              <div className={styles.campaignList}>
                {campaigns.length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyEmoji}>📭</span>
                    <p>ยังไม่มีรอบสั่งของ</p>
                    <p className={styles.emptyHint}>กด "+ เปิดรอบใหม่" เพื่อเริ่มต้น</p>
                  </div>
                ) : (
                  campaigns.map(campaign => (
                    <CampaignCard
                      key={campaign.id}
                      campaign={campaign}
                      orderCount={getCampaignOrders(campaign.id).length}
                      progress={getDeliveryProgress(campaign.id)}
                      onClick={() => selectCampaign(campaign)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Campaign Detail View */}
        {view === 'campaign' && selectedCampaign && (
          <div>
            <button className={styles.backBtn} onClick={goHome}>
              ← กลับ
            </button>

            <div className={styles.campaignDetail}>
              <div className={styles.campaignHeader}>
                <h2 className={styles.campaignTitle}>
                  {CATEGORIES.find(c => c.id === selectedCampaign.category)?.emoji}{' '}
                  {selectedCampaign.name}
                </h2>
                {selectedCampaign.description && (
                  <p className={styles.campaignDesc}>{selectedCampaign.description}</p>
                )}
                <div className={styles.campaignActions}>
                  {selectedCampaign.status === 'open' && (
                    <button
                      className={styles.closeBtn}
                      onClick={() => closeCampaign(selectedCampaign.id)}
                    >
                      🔒 ปิดรอบ
                    </button>
                  )}
                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteCampaign(selectedCampaign.id)}
                  >
                    🗑️ ลบ
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className={styles.summarySection}>
                <h3 className={styles.summaryTitle}>📊 สรุปยอดรวม</h3>
                <div className={styles.summaryGrid}>
                  {Object.entries(getSummary(selectedCampaign.id)).map(([item, qty]) => (
                    <div key={item} className={styles.summaryItem}>
                      <span className={styles.summaryName}>{item}</span>
                      <span className={styles.summaryQty}>{qty}</span>
                    </div>
                  ))}
                  {Object.keys(getSummary(selectedCampaign.id)).length === 0 && (
                    <p className={styles.noSummary}>ยังไม่มีรายการสั่ง</p>
                  )}
                </div>
              </div>

              {/* Add Order */}
              {selectedCampaign.status === 'open' && (
                <button
                  className={styles.addOrderBtn}
                  onClick={() => setShowNewOrder(true)}
                >
                  + เพิ่มรายการสั่ง
                </button>
              )}

              {showNewOrder && (
                <OrderForm
                  members={familyMembers}
                  campaignId={selectedCampaign.id}
                  onSubmit={addOrder}
                  onCancel={() => setShowNewOrder(false)}
                />
              )}

              {/* Orders List */}
              <div className={styles.ordersList}>
                <h3 className={styles.ordersTitle}>
                  📋 รายการสั่ง ({getCampaignOrders(selectedCampaign.id).length})
                </h3>
                {getCampaignOrders(selectedCampaign.id).length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyEmoji}>📭</span>
                    <p>ยังไม่มีใครสั่ง</p>
                  </div>
                ) : (
                  getCampaignOrders(selectedCampaign.id).map(order => (
                    <OrderCard
                      key={order.id}
                      order={order}
                      member={getMemberById(order.memberId)}
                      onToggleDelivered={toggleDelivered}
                      onDelete={deleteOrder}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <p>🏠 ครอบครัวโคจร • ข้อมูลบันทึกในเครื่อง</p>
      </footer>
    </div>
  )
}
