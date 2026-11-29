'use client'

import { useState, useEffect } from 'react'
import { ExternalLink } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

interface BucketListItem {
  id: string
  title: string
  description: string
  link: string
  category: string
  status?: 'To Do' | 'In Progress' | 'Done'
  completed?: boolean
  created_at: string
}

type BucketStatus = 'To Do' | 'In Progress' | 'Done'

export function BucketListSection() {
  const [items, setItems] = useState<BucketListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [mobileStatus, setMobileStatus] = useState<BucketStatus>('To Do')

  // Fetch items on mount
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const supabase = createClient()
        const { data } = await supabase
          .from('bucket_list')
          .select('*')
          .order('created_at', { ascending: false })

        if (data) {
          setItems(data as BucketListItem[])
        }
      } catch (error) {
        console.error('Error fetching bucket list:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  // Group items by status (handle both new status field and old completed field)
  const getStatus = (item: BucketListItem): 'To Do' | 'In Progress' | 'Done' => {
    if (item.status) return item.status
    return item.completed ? 'Done' : 'To Do'
  }
  
  const toDoItems = items.filter(item => getStatus(item) === 'To Do')
  const inProgressItems = items.filter(item => getStatus(item) === 'In Progress')
  const doneItems = items.filter(item => getStatus(item) === 'Done')

  const KanbanColumn = ({ 
    title, 
    items, 
    columnColor 
  }: { 
    title: string
    items: BucketListItem[]
    columnColor: string
  }) => (
    <div className="min-w-0 flex-1">
      <div className={`${columnColor} mb-3 rounded-lg p-3 sm:mb-4 sm:p-4`}>
        <h3 className="font-semibold text-sm">{title}</h3>
        <p className="text-xs text-muted-foreground mt-1">{items.length} items</p>
      </div>
      <div className="flex flex-col gap-3">
        {items.map(item => (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-card p-3 transition-all hover:border-primary hover:shadow-md sm:p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-foreground break-words">
                  {item.title}
                </h4>
                {item.description && (
                  <p className="text-xs mt-2 text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
            
            {/* Category Tag */}
            {item.category && (
              <div className="mt-3">
                <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {item.category}
                </span>
              </div>
            )}

            {/* Link */}
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:text-primary/80 text-xs mt-3"
              >
                View <ExternalLink size={12} />
              </a>
            )}
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            No items
          </div>
        )}
      </div>
    </div>
  )

  return (
    <section className="px-4 py-6 sm:px-6 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-12">
          <div className="flex items-center gap-3 mb-2 md:mb-4">
            <span className="text-2xl md:text-3xl">✨</span>
            <h1 className="text-3xl font-serif font-semibold text-foreground md:font-sans md:text-5xl">Bucket List</h1>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Things I want to explore, experience, and build.
          </p>
        </div>

        {/* Kanban Board */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : items.length > 0 ? (
          <>
          <div className="lg:hidden">
            <nav aria-label="Bucket list status" className="mb-4 flex gap-2 border-b border-border pb-2">
              {([
                { status: 'To Do' as const, count: toDoItems.length },
                { status: 'In Progress' as const, count: inProgressItems.length },
                { status: 'Done' as const, count: doneItems.length },
              ]).map(({ status, count }) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={mobileStatus === status}
                  onClick={() => setMobileStatus(status)}
                  className={`min-h-11 flex-1 rounded-md border px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mobileStatus === status ? 'border-foreground bg-foreground text-background' : 'border-border text-muted-foreground hover:text-foreground'}`}
                >
                  {status} <span className="opacity-70">{count}</span>
                </button>
              ))}
            </nav>
            {mobileStatus === 'To Do' && <KanbanColumn title="To Do" items={toDoItems} columnColor="bg-slate-100 dark:bg-slate-900" />}
            {mobileStatus === 'In Progress' && <KanbanColumn title="In Progress" items={inProgressItems} columnColor="bg-blue-100 dark:bg-blue-950" />}
            {mobileStatus === 'Done' && <KanbanColumn title="Done" items={doneItems} columnColor="bg-green-100 dark:bg-green-950" />}
          </div>
          <div className="hidden gap-6 lg:flex">
            <KanbanColumn title="To Do" items={toDoItems} columnColor="bg-slate-100 dark:bg-slate-900" />
            <KanbanColumn title="In Progress" items={inProgressItems} columnColor="bg-blue-100 dark:bg-blue-950" />
            <KanbanColumn title="Done" items={doneItems} columnColor="bg-green-100 dark:bg-green-950" />
          </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No bucket list items yet. Add one to get started!</p>
          </div>
        )}
      </div>
    </section>
  )
}
