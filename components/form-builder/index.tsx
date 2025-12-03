'use client'

import React, { useState, useMemo } from 'react'
import { createForm } from '@formily/core'
import { createSchemaField } from '@formily/react'
import { FormilyForm, FormilyFormLayout, FormilySubmit } from '@/lib/formily-form-provider'
import CodeMirror from '@uiw/react-codemirror'
import { json } from '@codemirror/lang-json'
import { oneDark } from '@codemirror/theme-one-dark'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { componentMap } from '@/lib/formily-shadcn-adapter'

const SchemaField = createSchemaField({
  components: componentMap,
})

interface FormBuilderProps {
  initialSchema?: any
  onSchemaChange?: (schema: any) => void
  onSubmit?: (values: any) => void
}

const defaultSchema = {
  type: 'object',
  properties: {
    username: {
      type: 'string',
      title: '用户名',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入用户名',
      },
      'x-validator': [
        {
          required: true,
          message: '用户名不能为空',
        },
        {
          min: 3,
          message: '用户名至少3个字符',
        },
      ],
    },
    email: {
      type: 'string',
      title: '邮箱',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入邮箱',
      },
      'x-validator': [
        {
          required: true,
          message: '邮箱不能为空',
        },
        {
          format: 'email',
          message: '请输入有效的邮箱地址',
        },
      ],
    },
    role: {
      type: 'string',
      title: '角色',
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      'x-component-props': {
        placeholder: '请选择角色',
        options: [
          { label: '管理员', value: 'admin' },
          { label: '用户', value: 'user' },
          { label: '访客', value: 'guest' },
        ],
      },
      'x-validator': [
        {
          required: true,
          message: '请选择角色',
        },
      ],
    },
    age: {
      type: 'number',
      title: '年龄',
      'x-decorator': 'FormItem',
      'x-component': 'InputNumber',
      'x-component-props': {
        min: 1,
        max: 120,
        placeholder: '请输入年龄',
      },
    },
    gender: {
      type: 'string',
      title: '性别',
      'x-decorator': 'FormItem',
      'x-component': 'RadioGroup',
      'x-component-props': {
        options: [
          { label: '男', value: 'male' },
          { label: '女', value: 'female' },
          { label: '其他', value: 'other' },
        ],
      },
    },
    bio: {
      type: 'string',
      title: '个人简介',
      'x-decorator': 'FormItem',
      'x-component': 'Textarea',
      'x-component-props': {
        placeholder: '请输入个人简介',
        rows: 4,
      },
    },
    subscribe: {
      type: 'boolean',
      title: '订阅通知',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox',
      'x-component-props': {
        children: '我同意接收邮件通知',
      },
    },
    enabled: {
      type: 'boolean',
      title: '启用账户',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
  },
}

export default function FormBuilder({
  initialSchema = defaultSchema,
  onSchemaChange,
  onSubmit,
}: FormBuilderProps) {
  const [schemaCode, setSchemaCode] = useState(
    JSON.stringify(initialSchema, null, 2)
  )
  const [error, setError] = useState<string | null>(null)
  const [formValues, setFormValues] = useState<any>({})

  const form = useMemo(() => {
    return createForm({
      validateFirst: true,
      effects() {},
    })
  }, [])

  const parsedSchema = useMemo(() => {
    try {
      const schema = JSON.parse(schemaCode)
      return schema
    } catch (err) {
      return null
    }
  }, [schemaCode])

  // 使用 useEffect 来处理副作用，移除 onSchemaChange 依赖避免循环
  React.useEffect(() => {
    try {
      const schema = JSON.parse(schemaCode)
      setError(null)
      if (onSchemaChange) {
        onSchemaChange(schema)
      }
    } catch (err: any) {
      setError(`JSON解析错误: ${err.message}`)
    }
  }, [schemaCode]) // 移除 onSchemaChange 避免无限循环

  const handleSubmit = (values: any) => {
    setFormValues(values)
    onSubmit?.(values)
    console.log('Form submitted:', values)
  }

  const handleCodeChange = (value: string) => {
    setSchemaCode(value)
  }

  const resetForm = () => {
    form.reset()
    setFormValues({})
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Schema 编辑器</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="code" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="code">JSON Schema</TabsTrigger>
              <TabsTrigger value="preview">预览</TabsTrigger>
            </TabsList>
            <TabsContent value="code" className="space-y-4">
              <CodeMirror
                value={schemaCode}
                height="600px"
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
            <TabsContent value="preview" className="space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <pre className="text-sm overflow-auto max-h-[600px] p-4 bg-muted rounded">
                    {schemaCode}
                  </pre>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>表单预览</CardTitle>
        </CardHeader>
        <CardContent>
          {parsedSchema ? (
            <FormilyForm form={form} onSubmit={handleSubmit}>
              <SchemaField schema={parsedSchema} />
              <div className="flex gap-4 mt-6">
                <FormilySubmit>
                  <Button type="submit">提交</Button>
                </FormilySubmit>
                <Button type="button" variant="outline" onClick={resetForm}>
                  重置
                </Button>
              </div>
            </FormilyForm>
          ) : (
            <Alert>
              <AlertDescription>
                请在左侧编辑器中输入有效的JSON Schema
              </AlertDescription>
            </Alert>
          )}

          {formValues && Object.keys(formValues).length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">提交的数据：</h3>
              <pre className="text-sm overflow-auto p-4 bg-muted rounded">
                {JSON.stringify(formValues, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}