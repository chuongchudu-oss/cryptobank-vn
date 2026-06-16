import { NextResponse } from 'next/server'

export async function GET() {
  const res = await fetch('https://api.coingecko.com/api/v3/global', {
    headers: { Accept: 'application/json' },
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch global data' }, { status: res.status })
  }

  const data = await res.json()
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30' },
  })
}
