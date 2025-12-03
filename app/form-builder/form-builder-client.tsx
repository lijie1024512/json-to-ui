'use client'

import FormBuilderWithExamples from '@/components/form-builder/form-builder-with-examples'
import { useCallback } from 'react'
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core"
import { FormSchemaProvider, useFormSchema } from '@/contexts/form-schema-context'
import { ExpertModeProvider, useExpertMode } from '@/contexts/expert-mode-context'
import { useTranslations } from 'next-intl'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
// import { useUniversalComponentAIActions } from '@/lib/universal-component-ai-actions'

function FormBuilderContent() {
  const { schema, setSchema, updateSchema } = useFormSchema()
  const { isExpertMode, toggleExpertMode } = useExpertMode()
  const t = useTranslations()

  // 初始化通用自定义组件功能
  // useUniversalComponentAIActions()

  // 让 AI 能够读取当前的 schema
  useCopilotReadable({
    description: t('copilot.readable.description'),
    value: schema,
  })

  // 获取步骤数组
  const steps = t.raw('copilot.generateFormSchema.steps') as string[]

  // 智能生成表单 schema 的 AI action - 简洁的调用说明
  useCopilotAction({
    name: "generateFormSchema",
    description: `生成 Formily JsonSchema 表单。

使用方法：
1. 分析用户需求，确定所需字段
2. 根据 instructions 中的组件列表生成 schema
3. 调用 generateFormSchema({ formSchema: {...} })

重要规则：
- 必须实际调用 action，不要只是解释
- 使用 x-component-props.options 定义 Select/RadioGroup 选项
- Tabs 组件必须用 string 类型
- 数据字段用 string/number/boolean，布局用 void

示例调用：
generateFormSchema({
  "formSchema": {
    "type": "object",
    "properties": {
      "name": {
        "type": "string",
        "title": "姓名",
        "x-decorator": "FormItem",
        "x-component": "Input",
        "x-component-props": { "placeholder": "请输入姓名" }
      }
    }
  }
})`,
    parameters: [
      {
        name: "formSchema",
        type: "object",
        description: t('copilot.generateFormSchema.parameterDescription'),
        required: true,
      }
    ],
    handler: async ({ formSchema }: { formSchema: any }) => {
      console.log('🎯 CopilotAction收到AI生成的参数:', JSON.stringify({ formSchema }, null, 2))

      try {
        // 验证AI生成的schema
        if (!formSchema) {
          console.error('❌ FormSchema为空')
          return t('copilot.generateFormSchema.errors.empty')
        }

        if (typeof formSchema !== 'object') {
          console.error('❌ FormSchema不是对象:', typeof formSchema, formSchema)
          return t('copilot.generateFormSchema.errors.invalidFormat')
        }

        if (!formSchema.type || !formSchema.properties) {
          console.error('❌ FormSchema缺少必要字段:', {
            type: formSchema.type,
            hasProperties: !!formSchema.properties,
            keys: Object.keys(formSchema)
          })
          return t('copilot.generateFormSchema.errors.missingFields')
        }

        console.log('✅ FormSchema验证通过，开始应用...')

        // 直接替换schema
        setSchema(formSchema)
        const fieldsCount = Object.keys(formSchema.properties || {}).length
        console.log(`✅ Schema应用成功，包含${fieldsCount}个字段`)

        return t('copilot.generateFormSchema.success', { count: fieldsCount })

      } catch (error) {
        console.error('❌ Handler执行出错:', error)
        const errorMsg = error instanceof Error ? error.message : String(error)
        return t('copilot.generateFormSchema.errors.failed', { error: errorMsg })
      }
    },
  })


  const handleFormSubmit = useCallback((values: any) => {
    console.log('Form submitted with values:', values)
    console.log('Current schema:', schema)
  }, [schema])

  const aiGuide = t.raw('formBuilder.aiGuide')

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-8">
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-3">
              <h1 className="text-4xl font-bold">{t('formBuilder.title')}</h1>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-full">
                <Label htmlFor="expert-mode" className="text-sm cursor-pointer">
                  专家模式
                </Label>
                <Switch
                  id="expert-mode"
                  checked={isExpertMode}
                  onCheckedChange={toggleExpertMode}
                  className="data-[state=checked]:bg-blue-600"
                />
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {t('formBuilder.subtitle')}
            </p>
            {isExpertMode && (
              <p className="text-sm text-blue-600 mt-2">
                专家模式已启用 - AI 将使用更详细的提示词处理复杂表单需求
              </p>
            )}
          </div>

          <FormBuilderWithExamples onSubmit={handleFormSubmit} />

          <div className="mt-12 p-6 bg-muted/30 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">{aiGuide.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-background rounded">
                <h3 className="font-semibold mb-2">{aiGuide.basicOperations.title}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {aiGuide.basicOperations.items.map((item: string, index: number) => (
                    <li key={index}>• "{item}"</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-background rounded">
                <h3 className="font-semibold mb-2">{aiGuide.customStyles.title}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {aiGuide.customStyles.items.map((item: string, index: number) => (
                    <li key={index}>• "{item}"</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-background rounded">
                <h3 className="font-semibold mb-2">{aiGuide.complexComponents.title}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {aiGuide.complexComponents.items.map((item: string, index: number) => (
                    <li key={index}>• "{item}"</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-background rounded">
                <h3 className="font-semibold mb-2">{aiGuide.universalComponents.title}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {aiGuide.universalComponents.items.map((item: string, index: number) => (
                    <li key={index}>• "{item}"</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">{aiGuide.smartFormGeneration.title}</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                  {aiGuide.smartFormGeneration.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-blue-600 dark:text-blue-400 mb-1 font-semibold">{aiGuide.smartFormGeneration.exampleDialog}</p>
                    <div className="bg-white dark:bg-gray-900 p-3 rounded border text-sm">
                      {aiGuide.smartFormGeneration.examples.map((example: string, index: number) => (
                        <p key={index} className="text-gray-600 mb-2">"{example}"</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-blue-600 dark:text-blue-400 mb-1 font-semibold">{aiGuide.smartFormGeneration.features}</p>
                    <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1 ml-2">
                      {aiGuide.smartFormGeneration.featureItems.map((item: string, index: number) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">{aiGuide.universalCustomComponents.title}</h4>
                <p className="text-sm text-purple-700 dark:text-purple-300 mb-3">
                  {aiGuide.universalCustomComponents.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-purple-600 dark:text-purple-400 mb-1 font-semibold">{aiGuide.universalCustomComponents.exampleDialog}</p>
                    <div className="bg-white dark:bg-gray-900 p-3 rounded border text-sm">
                      {aiGuide.universalCustomComponents.examples.map((example: string, index: number) => (
                        <p key={index} className="text-gray-600 mb-2">"{example}"</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-purple-600 dark:text-purple-400 mb-1 font-semibold">{aiGuide.universalCustomComponents.features}</p>
                    <ul className="text-xs text-purple-700 dark:text-purple-300 space-y-1 ml-2">
                      {aiGuide.universalCustomComponents.featureItems.map((item: string, index: number) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FormBuilderClient() {
  // 初始化为空的schema
  const emptySchema = {
    type: 'object',
    properties: {}
  }

  return (
    <ExpertModeProvider>
      <FormSchemaProvider initialSchema={emptySchema}>
        <FormBuilderContent />
      </FormSchemaProvider>
    </ExpertModeProvider>
  )
}
