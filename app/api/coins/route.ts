import { NextRequest, NextResponse } from 'next/server'

const CATEGORY_MAP: Record<string, string> = {
  'DeFi': 'decentralized-finance-defi',
  'Layer 1': 'layer-1',
  'Layer 2': 'layer-2',
  'NFT': 'non-fungible-tokens-nft',
  'Stablecoin': 'stablecoins',
  'Metaverse': 'metaverse',
  'Gaming': 'gaming',
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const page = searchParams.get('page') || '1'
  const perPage = searchParams.get('per_page') || '100'
  const categoryLabel = searchParams.get('category') || ''
  const categorySlug = CATEGORY_MAP[categoryLabel] || ''

  const categoryParam = categorySlug ? `&category=${categorySlug}` : ''
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h,24h,7d${categoryParam}`

  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch coins' }, { status: res.status })
  }

  const data = await res.json()
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30' },
  })
}
