'use client'

import useSWR from 'swr'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Coin } from '@/lib/types'
import { formatPrice, formatLargeNumber, formatSupply, formatPercent } from '@/lib/utils'
import Sparkline from './Sparkline'

const fetcher = (url: string) => fetch(url).then(r => r.json())

interface CoinTableProps {
  search: string
  category: string
}

type SortKey = 'market_cap_rank' | 'current_price' | 'price_change_percentage_24h' | 'market_cap' | 'total_volume'
type SortDir = 'asc' | 'desc'

export default function CoinTable({ search, category }: CoinTableProps) {
  const [page, setPage] = useState(1)
  const [sortKey, setSortKey] = useState<SortKey>('market_cap_rank')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  useEffect(() => { setPage(1) }, [category])

  const categoryParam = category && category !== 'Tất cả' ? `&category=${encodeURIComponent(category)}` : ''
  const { data: coins, isLoading, error } = useSWR<Coin[]>(
    `/api/coins?page=${page}&per_page=100${categoryParam}`,
    fetcher,
    { refreshInterval: 60000, revalidateOnFocus: false }
  )

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir(key === 'market_cap_rank' ? 'asc' : 'desc')
    }
  }

  const SortIcon = ({ k }: { k: SortKey }) => (
    <span className="ml-1 opacity-50">
      {sortKey === k ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  )

  const filtered = (coins || [])
    .filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const va = a[sortKey] ?? 0
      const vb = b[sortKey] ?? 0
      return sortDir === 'asc' ? (va as number) - (vb as number) : (vb as number) - (va as number)
    })

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <div className="flex gap-3 items-center text-gray-400">
        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span>Đang tải dữ liệu thị trường...</span>
      </div>
    </div>
  )

  if (error) return (
    <div className="flex items-center justify-center py-20 text-red-400">
      Không thể tải dữ liệu. Vui lòng thử lại.
    </div>
  )

  return (
    <div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-xs">
              <th className="py-3 pl-4 pr-2 text-left w-10 font-medium">#</th>
              <th className="py-3 px-2 text-left font-medium">Tên</th>
              <th
                className="py-3 px-2 text-right font-medium cursor-pointer hover:text-white whitespace-nowrap"
                onClick={() => handleSort('current_price')}
              >
                Giá <SortIcon k="current_price" />
              </th>
              <th
                className="py-3 px-2 text-right font-medium cursor-pointer hover:text-white whitespace-nowrap hidden sm:table-cell"
                onClick={() => handleSort('price_change_percentage_24h')}
              >
                1h % <SortIcon k="price_change_percentage_24h" />
              </th>
              <th
                className="py-3 px-2 text-right font-medium cursor-pointer hover:text-white whitespace-nowrap"
                onClick={() => handleSort('price_change_percentage_24h')}
              >
                24h % <SortIcon k="price_change_percentage_24h" />
              </th>
              <th className="py-3 px-2 text-right font-medium whitespace-nowrap hidden lg:table-cell">
                7d %
              </th>
              <th
                className="py-3 px-2 text-right font-medium cursor-pointer hover:text-white whitespace-nowrap hidden md:table-cell"
                onClick={() => handleSort('market_cap')}
              >
                Vốn hoá <SortIcon k="market_cap" />
              </th>
              <th
                className="py-3 px-2 text-right font-medium cursor-pointer hover:text-white whitespace-nowrap hidden md:table-cell"
                onClick={() => handleSort('total_volume')}
              >
                KL 24h <SortIcon k="total_volume" />
              </th>
              <th className="py-3 px-2 text-right font-medium whitespace-nowrap hidden xl:table-cell">
                Lưu hành
              </th>
              <th className="py-3 px-3 text-right font-medium hidden lg:table-cell">
                7 ngày
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(coin => {
              const pct1h = coin.price_change_percentage_1h_in_currency
              const pct24h = coin.price_change_percentage_24h
              const pct7d = coin.price_change_percentage_7d_in_currency
              const sparkPositive = (pct7d ?? pct24h) >= 0

              return (
                <tr
                  key={coin.id}
                  className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors group"
                >
                  <td className="py-3 pl-4 pr-2 text-gray-400">{coin.market_cap_rank}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <button className="text-gray-600 hover:text-yellow-400 transition-colors">★</button>
                      <div className="relative w-7 h-7 shrink-0">
                        <Image
                          src={coin.image}
                          alt={coin.name}
                          fill
                          sizes="28px"
                          className="rounded-full object-cover"
                          unoptimized
                        />
                      </div>
                      <div>
                        <a href="#" className="text-white font-medium hover:text-blue-400 transition-colors">
                          {coin.name}
                        </a>
                        <div className="text-gray-400 text-xs uppercase">{coin.symbol}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right text-white font-medium">
                    {formatPrice(coin.current_price)}
                  </td>
                  <td className={`py-3 px-2 text-right font-medium hidden sm:table-cell ${pct1h >= 0 ? 'text-[#16c784]' : 'text-[#ea3943]'}`}>
                    {pct1h != null ? formatPercent(pct1h) : '—'}
                  </td>
                  <td className={`py-3 px-2 text-right font-medium ${pct24h >= 0 ? 'text-[#16c784]' : 'text-[#ea3943]'}`}>
                    {formatPercent(pct24h)}
                  </td>
                  <td className={`py-3 px-2 text-right font-medium hidden lg:table-cell ${(pct7d ?? 0) >= 0 ? 'text-[#16c784]' : 'text-[#ea3943]'}`}>
                    {pct7d != null ? formatPercent(pct7d) : '—'}
                  </td>
                  <td className="py-3 px-2 text-right text-white hidden md:table-cell">
                    {formatLargeNumber(coin.market_cap)}
                  </td>
                  <td className="py-3 px-2 text-right hidden md:table-cell">
                    <div className="text-white">{formatLargeNumber(coin.total_volume)}</div>
                    <div className="text-gray-400 text-xs">{formatSupply(coin.total_volume / coin.current_price, coin.symbol)}</div>
                  </td>
                  <td className="py-3 px-2 text-right hidden xl:table-cell">
                    <div className="text-white text-xs">{formatSupply(coin.circulating_supply, coin.symbol)}</div>
                    {coin.max_supply && (
                      <div className="mt-1 h-1 bg-gray-700 rounded-full overflow-hidden w-24 ml-auto">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${Math.min(100, (coin.circulating_supply / coin.max_supply) * 100)}%` }}
                        />
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right hidden lg:table-cell">
                    <Sparkline
                      data={coin.sparkline_in_7d?.price || []}
                      positive={sparkPositive}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!search && (
        <div className="flex items-center justify-center gap-2 py-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm transition-colors"
          >
            ← Trước
          </button>
          <span className="text-gray-400 text-sm px-2">Trang {page}</span>
          <button
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700 text-sm transition-colors"
          >
            Tiếp →
          </button>
        </div>
      )}
    </div>
  )
}
