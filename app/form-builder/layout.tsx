import type { Metadata } from "next";
import { CopilotSidebarWrapper } from "@/components/copilot-sidebar-wrapper";

export const metadata: Metadata = {
  title: "表单构建器 - Form Builder with AI",
  description: "AI 驱动的表单构建器，使用 Formily 和 Shadcn UI 构建强大的动态表单",
};

export default function FormBuilderLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotSidebarWrapper>
      {children}
    </CopilotSidebarWrapper>
  );
}
