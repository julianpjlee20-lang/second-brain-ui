'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface MemoryEntry {
  id: string
  date: string
  content: string
  source: string
  updated_at: string
}

export default function MemoryDetailPage() {
  const params = useParams()
  const date = params.date as string
  const [memory, setMemory] = useState<MemoryEntry | null>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editedContent, setEditedContent] = useState('')

  useEffect(() => {
    fetchMemory()
  }, [date])

  async function fetchMemory() {
    try {
      const { data, error } = await supabase
        .from('memory_entries')
        .select('*')
        .eq('date', date)
        .single()

      if (error) throw error
      setMemory(data)
      setEditedContent(data.content)
    } catch (error) {
      console.error('載入失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    if (!memory) return

    try {
      const { error } = await supabase
        .from('memory_entries')
        .update({
          content: editedContent,
          source: 'web-ui'
        })
        .eq('id', memory.id)

      if (error) throw error

      setMemory({ ...memory, content: editedContent, source: 'web-ui' })
      setIsEditing(false)
      alert('儲存成功！')
    } catch (error) {
      console.error('儲存失敗:', error)
      alert('儲存失敗')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-xl">載入中...</div>
      </div>
    )
  }

  if (!memory) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">找不到這一天的記憶</p>
          <Link href="/memory" className="text-blue-400 hover:underline">
            ← 返回列表
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <Link href="/memory" className="text-blue-400 hover:underline">
            ← 返回列表
          </Link>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
            >
              ✏️ 編輯
            </button>
          )}
        </div>

        <h1 className="text-4xl font-bold mb-2">{memory.date}</h1>
        <p className="text-gray-400 mb-8">
          來源：{memory.source} | 更新時間：{new Date(memory.updated_at).toLocaleString('zh-TW')}
        </p>

        {isEditing ? (
          <div>
            <textarea
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="w-full h-96 bg-gray-800 text-white p-4 rounded font-mono text-sm"
            />
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded"
              >
                💾 儲存
              </button>
              <button
                onClick={() => {
                  setEditedContent(memory.content)
                  setIsEditing(false)
                }}
                className="bg-gray-600 hover:bg-gray-700 px-6 py-2 rounded"
              >
                ✖️ 取消
              </button>
            </div>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none">
            <pre className="bg-gray-800 p-6 rounded overflow-x-auto whitespace-pre-wrap">
              {memory.content}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
