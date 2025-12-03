'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { createForm } from '@formily/core'
import { createSchemaField,Schema } from '@formily/react'
import { FormilyForm, FormilyFormLayout, FormilySubmit } from '@/lib/formily-form-provider'
import CodeMirror from '@uiw/react-codemirror'
import { json } from '@codemirror/lang-json'
import { oneDark } from '@codemirror/theme-one-dark'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { componentMap } from '@/lib/formily-shadcn-adapter'
import {
  loginFormSchema,
  surveyFormSchema,
  registrationFormSchema,
  dynamicFormSchema
} from '@/lib/schema-examples'
import { useFormSchema } from '@/contexts/form-schema-context'
import { useTranslations } from 'next-intl'

const SchemaField = createSchemaField({
  components: componentMap,
})

interface FormBuilderWithExamplesProps {
  onSubmit?: (values: any) => void
}

export default function FormBuilderWithExamples({
  onSubmit,
}: FormBuilderWithExamplesProps) {
  const { schema, setSchema } = useFormSchema()
  const t = useTranslations()
  console.log('FormBuilderWithExamples-schema', schema)
  const [selectedExample, setSelectedExample] = useState('default')
  const [error, setError] = useState<string | null>(null)
  const [formValues, setFormValues] = useState<any>({})
  const [activeTab, setActiveTab] = useState('code')
  const [formState,setFormState] = useState({})
  
  // 获取示例数据（使用翻译）
  const schemaExamples = useMemo(() => ({
    default: {
      name: t('formExamples.default.name'),
      description: t('formExamples.default.description'),
      schema: {
        type: 'object',
        properties: {
          username: {
            type: 'string',
            title: t('formFields.username'),
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-component-props': {
              placeholder: t('formFields.username'),
            },
            'x-validator': [
              {
                required: true,
                message: t('formFields.validation.required'),
              },
            ],
          },
          email: {
            type: 'string',
            title: t('formFields.email'),
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-component-props': {
              placeholder: t('formFields.email'),
            },
            'x-validator': [
              {
                format: 'email',
                message: t('formFields.validation.email'),
              },
            ],
          },
        },
      },
    },
    login: {
      name: t('formExamples.login.name'),
      description: t('formExamples.login.description'),
      schema: loginFormSchema,
    },
    survey: {
      name: t('formExamples.survey.name'),
      description: t('formExamples.survey.description'),
      schema: surveyFormSchema,
    },
    registration: {
      name: t('formExamples.registration.name'),
      description: t('formExamples.registration.description'),
      schema: registrationFormSchema,
    },
    dynamic: {
      name: t('formExamples.dynamic.name'),
      description: t('formExamples.dynamic.description'),
      schema: dynamicFormSchema,
    },
  }), [t])
  const form = useMemo(() => {
    return createForm({
      validateFirst: true,
      effects() {},
    })
  }, [])
 
  // 监听 schema 变化，清除表单图结构
  useEffect(() => {
    form.clearFormGraph('*',false)
    // setFormState(schema)
  }, [schema])

  const handleSubmit = (values: any) => {
    setFormValues(values)
    onSubmit?.(values)
    console.log('Form submitted:', values)
  }

  const handleCodeChange = (value: string) => {
    try {
      const parsed = JSON.parse(value)
      console.log('CodeMirror 解析的 schema:', parsed)
      console.log('当前 Context schema:', schema)
      setSchema(parsed) // 直接更新 Context 中的 schema
      setError(null)
    } catch (err) {
      setError(t('common.error') + ': Invalid JSON format')
    }
  }

  const handleExampleChange = (value: string) => {
    setSelectedExample(value)
    const example = schemaExamples[value as keyof typeof schemaExamples]
    setSchema(example.schema) // 更新 Context 中的 schema
    form.reset()
    setFormValues({})
  }

  const resetForm = () => {
    form.reset()
    setFormValues({})
  }

  const formatCode = () => {
    try {
      const codeString = JSON.stringify(schema, null, 2)
      // 格式化已经是正确的，因为我们总是用格式化后的 JSON
      setError(null)
    } catch (err) {
      setError(t('common.error') + ': Invalid JSON format')
    }
  }

  // 直接从 Context 的 schema 生成 JSON 字符串显示
  const schemaCode = JSON.stringify(schema, null, 2)


  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>{t('common.schema')} {t('common.editor')}</CardTitle>
          <CardDescription>
            {t('formBuilder.subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="example-select">{t('formExamples.selectExample')}</Label>
            <Select value={selectedExample} onValueChange={handleExampleChange}>
              <SelectTrigger id="example-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(schemaExamples).map(([key, example]) => (
                  <SelectItem key={key} value={key}>
                    {example.name} - {example.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="code">{t('common.editor')}</TabsTrigger>
              <TabsTrigger value="preview">{t('common.schema')} {t('common.preview')}</TabsTrigger>
            </TabsList>
            <TabsContent value="code" className="space-y-2">
              <div className="flex justify-end">
                <Button variant="outline" size="sm" onClick={formatCode}>
                  {t('common.format')}
                </Button>
              </div>
              <CodeMirror
                value={schemaCode}
                height="500px"
                extensions={[json()]}
                theme={oneDark}
                onChange={handleCodeChange}
              />
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </TabsContent>
            <TabsContent value="preview">
              <Card>
                <CardContent className="pt-6">
                  <pre className="text-sm overflow-auto max-h-[500px] p-4 bg-muted rounded">
                    {schemaCode}
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>{t('common.form')} {t('common.preview')}</CardTitle>
          <CardDescription>
            {t('common.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {schema ? (
            <>
              <FormilyForm form={form} onSubmit={handleSubmit} >
                <SchemaField
                  schema={schema}
                  
                />
                <div className="flex gap-4 mt-6">
                  <FormilySubmit>
                    <Button type="submit">{t('common.submit')}</Button>
                  </FormilySubmit>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    {t('common.reset')}
                  </Button>
                </div>
              </FormilyForm>

              {formValues && Object.keys(formValues).length > 0 && (
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-base">{t('common.submittedData')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-sm overflow-auto p-4 bg-muted rounded">
                      {JSON.stringify(formValues, null, 2)}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Alert>
              <AlertDescription>
                {t('common.invalidSchema')}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}