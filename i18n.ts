// 支持的语言列表
export const locales = ['zh', 'en'] as const;
export type Locale = (typeof locales)[number];

// 默认语言
export const defaultLocale: Locale = 'zh';

// 获取指定语言的消息
export async function getMessages(locale: Locale = defaultLocale) {
  if (!locales.includes(locale)) {
    locale = defaultLocale;
  }

  return (await import(`./messages/${locale}.json`)).default;
}

