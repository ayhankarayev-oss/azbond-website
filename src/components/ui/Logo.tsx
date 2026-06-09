'use client'

import Image from 'next/image'
import { useState } from 'react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: { h: 36, textClass: 'text-[20px]' },
  md: { h: 44, textClass: 'text-[26px]' },
  lg: { h: 56, textClass: 'text-[32px]' },
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const [imgError, setImgError] = useState(false)
  const s = sizes[size]

  if (!imgError) {
    return (
      <Image
        src="/logo.png"
        alt="AzBond Logo"
        width={s.h * 3.2}
        height={s.h}
        className={`object-contain ${className}`}
        onError={() => setImgError(true)}
        priority
      />
    )
  }

  // SVG fallback if /logo.png not found
  return (
    <div className={`flex items-center gap-0 ${className}`}>
      <svg width={s.h * 3.4} height={s.h} viewBox="0 0 240 68" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Roof / warehouse outline */}
        <polyline points="10,44 68,10 126,44" fill="none" stroke="#CC2020" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
        {/* Warehouse door between az and bond */}
        <rect x="62" y="28" width="12" height="18" rx="1" fill="#1A1A1A"/>
        <line x1="68" y1="28" x2="68" y2="46" stroke="#CC2020" strokeWidth="1.5"/>
        {/* Forklift silhouette (simplified) */}
        <g transform="translate(118,22)">
          <rect x="0" y="8" width="16" height="10" rx="2" fill="#CC2020"/>
          <rect x="14" y="4" width="3" height="14" rx="1" fill="#CC2020"/>
          <rect x="17" y="4" width="6" height="2" rx="1" fill="#CC2020"/>
          <circle cx="4" cy="20" r="3" fill="#1A1A1A"/>
          <circle cx="12" cy="20" r="3" fill="#1A1A1A"/>
        </g>
        {/* "az" text in red */}
        <text x="6" y="58" fontFamily="Georgia, serif" fontWeight="900" fontSize="32" fill="#CC2020" letterSpacing="-1">az</text>
        {/* "bond" text in black */}
        <text x="80" y="58" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="32" fill="#1A1A1A" letterSpacing="-0.5">bond</text>
      </svg>
    </div>
  )
}
