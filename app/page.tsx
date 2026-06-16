'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import MarketStats from '@/components/MarketStats'
import CoinTable from '@/components/CoinTable'

const CATEGORIES = ['Tất cả', 'DeFi', 'Layer 1', 'Layer 2', 'NFT', 'Stablecoin', 'Metaverse', 'Gaming']

export default function Home() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Tất cả')

  return (
    <div className="min-h-screen bg-[#0b1120]">
      <MarketStats />
      <Header search={search} onSearch={setSearch} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <main className="max-w-[1400px] mx-auto px-4 py-6">
        {/* Hero */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">
            Bảng Giá Tiền Điện Tử Hôm Nay
          </h1>
          <p className="text-gray-400 text-sm">
            Cập nhật giá Bitcoin, Ethereum và hơn 10,000+ tiền điện tử theo thời gian thực •{' '}
            <span className="text-blue-400">Dữ liệu tự động làm mới mỗi 60 giây</span>
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Table card */}
        <div id="coin-table" className="bg-[#0d1421] rounded-2xl border border-gray-800 overflow-hidden">
          <CoinTable search={search} category={activeCategory} />
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-600 text-xs mt-6">
          Dữ liệu được cung cấp bởi CoinGecko API • CryptoBank.vn không phải là lời khuyên đầu tư
        </p>
      </main>
    </div>
  )
}
