'use client'

import useSWR from 'swr'
import { GlobalData } from '@/lib/types'
import { formatLargeNumber, formatPercent } from '@/lib/utils'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function MarketStats() {
  const { data } = useSWR<GlobalData>('/api/global', fetcher, { refreshInterval: 60000 })

  if (!data?.data) {
    return (
      <div className="border-b border-gray-800 bg-[#0d1421]">
        <div className="max-w-[1400px] mx-auto px-4 py-2 flex gap-6 text-xs text-gray-400 overflow-x-auto whitespace-nowrap">
          <span>Đang tải dữ liệu thị trường...</span>
        </div>
      </div>
    )
  }

  const g = data.data
  const mcapChange = g.market_cap_change_percentage_24h_usd
  const isUp = mcapChange >= 0

  return (
    <div className="border-b border-gray-800 bg-[#0d1421]">
      <div className="max-w-[1400px] mx-auto px-4 py-2 flex gap-6 text-xs text-gray-400 overflow-x-auto whitespace-nowrap">
        <span>
          Coins:{' '}
          <a href="#" className="text-blue-400 hover:underline">
            {g.active_cryptocurrencies.toLocaleString()}
          </a>
        </span>
        <span>
          Sàn giao dịch:{' '}
          <a href="#" className="text-blue-400 hover:underline">
            {g.markets}
          </a>
        </span>
        <span className="hidden sm:inline">
          Vốn hoá TT:{' '}
          <a href="#" className="text-white hover:underline">
            {formatLargeNumber(g.total_market_cap.usd)}
          </a>{' '}
          <span className={isUp ? 'text-[#16c784]' : 'text-[#ea3943]'}>
            {formatPercent(mcapChange)}
          </span>
        </span>
        <span className="hidden sm:inline">
          Khối lượng 24h:{' '}
          <a href="#" className="text-white hover:underline">
            {formatLargeNumber(g.total_volume.usd)}
          </a>
        </span>
        <span className="hidden md:inline">
          Thống trị:{' '}
          <span className="text-white">BTC {g.market_cap_percentage.btc.toFixed(1)}%</span>
          {' · '}
          <span className="text-white">ETH {g.market_cap_percentage.eth.toFixed(1)}%</span>
        </span>
      </div>
    </div>
  )
}
