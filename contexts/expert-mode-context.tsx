'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface ExpertModeContextType {
  isExpertMode: boolean
  toggleExpertMode: () => void
  setExpertMode: (value: boolean) => void
}

const ExpertModeContext = createContext<ExpertModeContextType | undefined>(undefined)

export function ExpertModeProvider({ children }: { children: ReactNode }) {
  const [isExpertMode, setIsExpertMode] = useState(false)

  const toggleExpertMode = useCallback(() => {
    setIsExpertMode(prev => !prev)
  }, [])

  const setExpertMode = useCallback((value: boolean) => {
    setIsExpertMode(value)
  }, [])

  return (
    <ExpertModeContext.Provider value={{ isExpertMode, toggleExpertMode, setExpertMode }}>
      {children}
    </ExpertModeContext.Provider>
  )
}

export function useExpertMode() {
  const context = useContext(ExpertModeContext)
  if (context === undefined) {
    throw new Error('useExpertMode must be used within an ExpertModeProvider')
  }
  return context
}
