'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { AbstractIntlMessages, NextIntlClientProvider } from 'next-intl'
import type { Locale } from '@/i18n'
import { defaultLocale } from '@/i18n'

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export function LocaleProvider({
  children,
  messages: initialMessages
}: {
  children: ReactNode
  messages: AbstractIntlMessages
}) {
  const router = useRouter()
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)
  const [messages, setMessages] = useState(initialMessages)
  const [isInitialized, setIsInitialized] = useState(false)

  // 从 localStorage 读取保存的语言设置
  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale
    if (savedLocale && (savedLocale === 'zh' || savedLocale === 'en')) {
      setLocaleState(savedLocale)
      // 加载对应语言的消息
      loadMessages(savedLocale)
    } else {
      setIsInitialized(true)
    }
  }, [])

  const loadMessages = async (newLocale: Locale) => {
    try {
      const newMessages = await import(`@/messages/${newLocale}.json`)
      setMessages(newMessages.default)
      setIsInitialized(true)
    } catch (error) {
      console.error('Failed to load messages:', error)
      setIsInitialized(true)
    }
  }

  const setLocale = async (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('locale', newLocale)
    await loadMessages(newLocale)
  }

  if (!isInitialized) {
    return null
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider messages={messages} locale={locale}>
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}
