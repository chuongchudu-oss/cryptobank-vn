'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'

const NAV_ITEMS: { label: string; category?: string }[] = [
  { label: 'Tiền Điện Tử', category: 'Tất cả' },
  { label: 'NFT', category: 'NFT' },
  { label: 'DeFi', category: 'DeFi' },
  { label: 'Sàn Giao Dịch' },
  { label: 'Tin Tức' },
]

interface HeaderProps {
  search: string
  onSearch: (v: string) => void
  activeCategory: string
  onCategoryChange: (cat: string) => void
}

export default function Header({ search, onSearch, activeCategory, onCategoryChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNavClick(item: typeof NAV_ITEMS[0]) {
    if (item.category) {
      onCategoryChange(item.category)
      document.getElementById('coin-table')?.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0d1421] border-b border-gray-800">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <span className="text-white font-bold text-sm">CB</span>
          </div>
          <span className="text-white font-bold text-lg hidden sm:block">
            Crypto<span className="text-blue-400">Bank</span>
            <span className="text-gray-400 text-xs font-normal">.vn</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm text-gray-300 ml-2">
          {NAV_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                item.category && activeCategory === item.category
                  ? 'bg-gray-700 text-white'
                  : 'hover:bg-gray-800 hover:text-white'
              } ${!item.category ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              title={!item.category ? 'Sắp ra mắt' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="relative w-full max-w-[280px]">
          <input
            type="text"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Tìm kiếm coin..."
            className="w-full bg-gray-800 text-white placeholder-gray-400 text-sm rounded-xl px-4 py-2 pl-9 outline-none focus:ring-1 focus:ring-blue-500 transition"
          />
          <svg className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Portfolio btn */}
        <button className="hidden sm:flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Danh mục
        </button>

        {/* Mobile menu */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-400 hover:text-white p-1">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-800 bg-[#0d1421] px-4 py-2">
          {NAV_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item)}
              className={`block w-full text-left py-2 text-sm transition-colors ${
                item.category ? 'text-gray-300 hover:text-white' : 'text-gray-600 cursor-not-allowed'
              }`}
            >
              {item.label}{!item.category && ' (sắp ra mắt)'}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
