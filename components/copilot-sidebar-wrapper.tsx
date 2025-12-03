'use client'

import { CopilotKit } from "@copilotkit/react-core"
import { CopilotSidebar } from "@copilotkit/react-ui"
import "@copilotkit/react-ui/styles.css"
import { ExpertModeProvider, useExpertMode } from "@/contexts/expert-mode-context"
import { useLocale } from "@/contexts/locale-context"
import { basicInstructions, expertInstructions } from "@/lib/prompts"
import { basicInstructions as basicInstructionsEn, expertInstructions as expertInstructionsEn } from "@/lib/prompts-en"

interface CopilotSidebarWrapperProps {
  children: React.ReactNode
}

// 内部组件，使用 ExpertMode context
function CopilotSidebarInner({ children }: { children: React.ReactNode }) {
  const { isExpertMode } = useExpertMode()
  const { locale } = useLocale()

  // 根据语言选择提示词文件
  // 英文语言 → 使用 prompts-en.ts
  // 中文语言 → 使用 prompts.ts
  const useEnglishPrompts = locale === 'en'
  
  const instructions = useEnglishPrompts
    ? (isExpertMode ? expertInstructionsEn : basicInstructionsEn)
    : (isExpertMode ? expertInstructions : basicInstructions)

  return (
    <CopilotKit
      runtimeUrl={process.env.NEXT_PUBLIC_COPILOTKIT_RUNTIME_URL}
      publicApiKey={process.env.NEXT_PUBLIC_COPILOT_API_KEY}
    >
      <CopilotSidebar
        instructions={instructions}
        labels={{
          title: isExpertMode ? "表单设计助手 (专家模式)" : "表单设计助手",
          initial: isExpertMode
            ? "你好！专家模式已启用。我现在可以处理更复杂的表单需求，包括高级布局、动态联动、复杂验证等。有什么需要帮助的吗？"
            : "你好！我是你的表单设计助手。我可以帮你创建和修改表单，添加验证规则，设置字段联动等。有什么需要帮助的吗？",
          placeholder: "描述你想要的表单修改...",
        }}
        defaultOpen={false}
        clickOutsideToClose={false}
      >
        {children}
      </CopilotSidebar>
    </CopilotKit>
  )
}

// 外部组件，提供 ExpertModeProvider
export function CopilotSidebarWrapper({ children }: CopilotSidebarWrapperProps) {
  return (
    <ExpertModeProvider>
      <CopilotSidebarInner>
        {children}
      </CopilotSidebarInner>
    </ExpertModeProvider>
  )
}
