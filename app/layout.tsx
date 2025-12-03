import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";
import { getMessages, defaultLocale } from '@/i18n';
import { LocaleProvider } from '@/contexts/locale-context';
import LanguageSwitcher from '@/components/language-switcher';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Form Builder with AI",
  description: "AI-powered form builder with CopilotKit",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 获取默认语言的消息
  const messages = await getMessages(defaultLocale);

  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider messages={messages}>
          <CopilotKit
            runtimeUrl={process.env.NEXT_PUBLIC_COPILOTKIT_RUNTIME_URL}
            publicApiKey={process.env.NEXT_PUBLIC_COPILOT_API_KEY}
          >
            <CopilotSidebar
              instructions={messages.copilot?.instructions as string}
              labels={{
                title: messages.copilot?.title as string,
                initial: messages.copilot?.initial as string,
                placeholder: messages.copilot?.placeholder as string,
              }}
              defaultOpen={false}
              clickOutsideToClose={false}
            >
              <div className="fixed top-4 right-4 z-30">
                <LanguageSwitcher />
              </div>
              {children}
            </CopilotSidebar>
          </CopilotKit>
        </LocaleProvider>
      </body>
    </html>
  );
}
