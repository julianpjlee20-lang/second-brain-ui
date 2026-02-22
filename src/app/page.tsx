import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-6">OpenClaw Second Brain</h1>
        <p className="text-xl text-gray-300 mb-8">
          你的筆記、記憶、專案 — 全部在這裡
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/memory" className="bg-blue-600 hover:bg-blue-700 p-6 rounded-lg transition">
            <h2 className="text-2xl font-bold mb-2">📅 每日記憶</h2>
            <p className="text-gray-200">瀏覽和編輯每日工作日誌</p>
          </Link>
          
          <Link href="/notes" className="bg-green-600 hover:bg-green-700 p-6 rounded-lg transition">
            <h2 className="text-2xl font-bold mb-2">📝 筆記系統</h2>
            <p className="text-gray-200">PARA 架構的知識管理</p>
          </Link>
          
          <Link href="/projects" className="bg-purple-600 hover:bg-purple-700 p-6 rounded-lg transition">
            <h2 className="text-2xl font-bold mb-2">🚀 專案總覽</h2>
            <p className="text-gray-200">Linear 專案同步與管理</p>
          </Link>
          
          <Link href="/search" className="bg-orange-600 hover:bg-orange-700 p-6 rounded-lg transition">
            <h2 className="text-2xl font-bold mb-2">🔍 全文搜尋</h2>
            <p className="text-gray-200">快速找到任何筆記或記憶</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
