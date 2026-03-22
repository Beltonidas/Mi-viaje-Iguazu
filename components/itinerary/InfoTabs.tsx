'use client'

import { useState } from 'react'
import type { InfoTab, TabType } from '@/types'
import styles from './InfoTabs.module.css'

interface InfoTabsProps {
  tabs: InfoTab[]
}

const TAB_LABELS: Record<TabType, string> = {
  tips: '💡 Tips',
  transport: '🚌 Transporte',
  docs: '📄 Docs',
}

export default function InfoTabs({ tabs }: InfoTabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>(tabs[0]?.type ?? 'tips')

  if (!tabs || tabs.length === 0) return null

  const currentTab = tabs.find(t => t.type === activeTab) ?? tabs[0]

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList} role="tablist">
        {tabs.map(tab => (
          <button
            key={tab.type}
            role="tab"
            aria-selected={activeTab === tab.type}
            className={`${styles.tabBtn}${activeTab === tab.type ? ` ${styles.active}` : ''}`}
            onClick={() => setActiveTab(tab.type)}
          >
            {TAB_LABELS[tab.type] ?? tab.label}
          </button>
        ))}
      </div>

      <ul className={styles.tabContent} role="tabpanel">
        {currentTab?.items.map((item, idx) => (
          <li key={idx} className={styles.tabItem}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
