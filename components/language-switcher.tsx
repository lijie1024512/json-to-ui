'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTranslations } from 'next-intl'
import { useLocale } from '@/contexts/locale-context'
import type { Locale } from '@/i18n'

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale()
  const t = useTranslations('language')

  const handleLocaleChange = (newLocale: string) => {
    setLocale(newLocale as Locale)
  }

  return (
    <Select value={locale} onValueChange={handleLocaleChange}>
      <SelectTrigger className="w-[140px]">
        <SelectValue placeholder={t('switch')} />
      </SelectTrigger>
      <SelectContent className="!z-30">
        <SelectItem value="zh">{t('chinese')}</SelectItem>
        <SelectItem value="en">{t('english')}</SelectItem>
      </SelectContent>
    </Select>
  )
}

