'use client'

import type {ReactNode} from 'react'
import {startEnquiry} from './enquiry-line'

/** Jumps to the enquiry form with the enquiry type already chosen. */
export function PrefillButton({type, children, className = ''}: {type: string; children: ReactNode; className?: string}) {
  return (
    <a
      href="#enquire"
      className={className}
      onClick={(e) => {
        e.preventDefault()
        startEnquiry(type)
      }}
    >
      {children}
    </a>
  )
}
