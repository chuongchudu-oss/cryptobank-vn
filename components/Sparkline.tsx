'use client'

interface SparklineProps {
  data: number[]
  positive: boolean
  width?: number
  height?: number
}

export default function Sparkline({ data, positive, width = 120, height = 40 }: SparklineProps) {
  if (!data || data.length === 0) return <div className="w-[120px] h-[40px]" />

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / range) * height
    return `${x},${y}`
  })

  const color = positive ? '#16c784' : '#ea3943'

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.join(' ')}
      />
    </svg>
  )
}
