import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import AppHeader from '@/components/ui/AppHeader'
import Footer from '@/components/ui/Footer'
import TripHero from '@/components/itinerary/TripHero'
import TripMeta from '@/components/itinerary/TripMeta'
import ProgressManager from '@/components/itinerary/ProgressManager'
import type { Metadata } from 'next'
import type { Day, PreTripGroup, UserTaskProgress, UserPreTripProgress, InfoTab, TabType } from '@/types'

export const metadata: Metadata = {
  title: 'Mi Viaje Iguazú · Itinerario',
}

interface DayRow {
  id: string
  day_number: number
  date_label: string
  title: string
  tasks: { id: string; text: string; order_index: number }[]
  info_content: { tab_type: string; items: unknown }[]
}

interface PreTripGroupRow {
  id: string
  title: string
  emoji: string
  order_index: number
  pre_trip_tasks: { id: string; text: string; order_index: number }[]
}

function parseInfoItems(raw: unknown): { text: string }[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> =>
      typeof item === 'object' && item !== null && 'text' in item
    )
    .map(item => ({ text: String(item.text) }))
}

function buildInfoTabs(infoContent: { tab_type: string; items: unknown }[]): InfoTab[] {
  const merged = new Map<string, InfoTab>()
  for (const ic of infoContent) {
    const type = ic.tab_type as TabType
    const items = parseInfoItems(ic.items)
    const existing = merged.get(type)
    if (existing) {
      existing.items.push(...items)
    } else {
      merged.set(type, { type, label: type, items })
    }
  }
  return Array.from(merged.values())
}

export default async function HomePage() {
  const supabase = await createClient()

  // Auth check — use getUser for security (not getSession)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch days + tasks + info_content
  const { data: daysRaw } = await supabase
    .from('days')
    .select('*, tasks(*), info_content(*)')
    .order('day_number') as { data: DayRow[] | null }

  // Fetch user task progress
  const { data: taskProgressRaw } = await supabase
    .from('user_task_progress')
    .select('task_id, is_completed')
    .eq('user_id', user.id)

  // Fetch pre-trip groups + tasks
  const { data: preTripGroupsRaw } = await supabase
    .from('pre_trip_groups')
    .select('*, pre_trip_tasks(*)')
    .order('order_index') as { data: PreTripGroupRow[] | null }

  // Fetch user pre-trip progress
  const { data: preTripProgressRaw } = await supabase
    .from('user_pre_trip_progress')
    .select('pre_trip_task_id, is_completed')
    .eq('user_id', user.id)

  // Map to app types
  const days: Day[] = (daysRaw ?? []).map(d => ({
    id: d.id,
    dayNumber: d.day_number,
    dateLabel: d.date_label,
    title: d.title,
    tasks: (d.tasks ?? [])
      .map((t: { id: string; text: string; order_index: number }) => ({
        id: t.id,
        text: t.text,
        orderIndex: t.order_index,
      }))
      .sort((a: { orderIndex: number }, b: { orderIndex: number }) => a.orderIndex - b.orderIndex),
    infoTabs: buildInfoTabs(d.info_content ?? []),
  }))

  const preTripGroups: PreTripGroup[] = (preTripGroupsRaw ?? []).map(g => ({
    id: g.id,
    title: g.title,
    emoji: g.emoji,
    orderIndex: g.order_index,
    tasks: (g.pre_trip_tasks ?? [])
      .map((t: { id: string; text: string; order_index: number }) => ({
        id: t.id,
        text: t.text,
        orderIndex: t.order_index,
      }))
      .sort((a: { orderIndex: number }, b: { orderIndex: number }) => a.orderIndex - b.orderIndex),
  }))

  const initialTaskProgress: UserTaskProgress[] = (taskProgressRaw ?? []).map(p => ({
    taskId: p.task_id,
    isCompleted: p.is_completed,
  }))

  const initialPreTripProgress: UserPreTripProgress[] = (preTripProgressRaw ?? []).map(p => ({
    preTaskId: p.pre_trip_task_id,
    isCompleted: p.is_completed,
  }))

  return (
    <>
      <AppHeader user={user} />
      <main>
        <TripHero />
        <TripMeta />
        <ProgressManager
          days={days}
          preTripGroups={preTripGroups}
          userId={user.id}
          initialTaskProgress={initialTaskProgress}
          initialPreTripProgress={initialPreTripProgress}
        />
      </main>
      <Footer />
    </>
  )
}
