'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

interface MemoryEntry {
  id: string
  date: string
  content: string
  source: string
}

export default function MemoryPage() {
  const [memories, setMemories] = useState<MemoryEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMemories()
  }, [])

  async function fetchMemories() {
    try {
      const { data, error } = await supabase
        .from('memory_entries')
        .select('*')
        .order('date', { ascending: false })
        .limit(30)

      if (error) throw error
      setMemories(data || [])
    } catch (error) {
      console.error('載入失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-xl">載入中...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">📅 每日記憶</h1>
          <Link href="/" className="text-blue-400 hover:underline">
            ← 返回首頁
          </Link>
        </div>

        <div className="grid gap-4">
          {memories.map((memory) => (
            <Link
              key={memory.id}
              href={`/memory/${memory.date}`}
              className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold">{memory.date}</h2>
                <span className="text-sm text-gray-400">{memory.source}</span>
              </div>
              <p className="text-gray-300 line-clamp-3">
                {memory.content.substring(0, 200)}...
              </p>
            </Link>
          ))}
        </div>

        {memories.length === 0 && (
          <div className="text-center text-gray-400 mt-12">
            <p className="text-xl">還沒有記憶資料</p>
            <p className="mt-2">開始使用 OpenClaw 記錄你的每日工作吧！</p>
          </div>
        )}
      </div>
    </div>
  )
}
