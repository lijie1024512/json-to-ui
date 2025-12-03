'use client'

import { useCopilotAction } from '@copilotkit/react-core'
import { useState, useCallback } from 'react'
import { CustomComponentSchema, CustomComponent, convertToFormilySchema, ComponentLibrarySchema } from '@/lib/custom-component-schema'
import { componentMap } from '@/lib/formily-shadcn-adapter'

interface CustomComponentStore {
  components: CustomComponent[]
  library: {
    name: string
    version: string
    description?: string
  }
}

interface UseCustomComponentActionProps {
  onComponentCreated?: (component: CustomComponent) => void
  onComponentUpdated?: (component: CustomComponent) => void
  onComponentDeleted?: (componentId: string) => void
  onLibraryUpdated?: (store: CustomComponentStore) => void
  initialComponents?: CustomComponent[]
}

export function useCustomComponentAction({
  onComponentCreated,
  onComponentUpdated,
  onComponentDeleted,
  onLibraryUpdated,
  initialComponents = [],
}: UseCustomComponentActionProps = {}) {
  const [componentStore, setComponentStore] = useState<CustomComponentStore>({
    components: initialComponents,
    library: {
      name: '自定义组件库',
      version: '1.0.0',
      description: 'Formily + Shadcn 自定义组件库',
    },
  })

  // 创建单个自定义组件
  useCopilotAction({
    name: 'createCustomComponent',
    description: '创建一个新的自定义组件，支持各种表单控件类型，包含完整的属性配置、验证规则、响应式逻辑等',
    parameters: [
      {
        name: 'component',
        type: 'object',
        description: '自定义组件配置',
        properties: {
          name: {
            type: 'string',
            description: '组件名称',
          },
          title: {
            type: 'string',
            description: '组件标题（显示在表单中）',
          },
          description: {
            type: 'string',
            description: '组件描述',
          },
          dataType: {
            type: 'string',
            enum: ['string', 'number', 'boolean', 'array', 'object'],
            description: '数据类型',
          },
          componentType: {
            type: 'string',
            enum: ['Input', 'InputNumber', 'Textarea', 'Select', 'RadioGroup', 'Checkbox', 'Switch', 'DatePicker', 'Button'],
            description: '组件类型',
          },
          componentProps: {
            type: 'object',
            description: '组件特定属性配置',
          },
          baseProps: {
            type: 'object',
            description: '基础属性（样式、禁用状态等）',
          },
          validators: {
            type: 'array',
            description: '验证规则列表',
            items: {
              type: 'object',
              properties: {
                required: { type: 'boolean' },
                message: { type: 'string' },
                min: { type: 'number' },
                max: { type: 'number' },
                pattern: { type: 'string' },
                format: { type: 'string', enum: ['email', 'url', 'phone', 'number'] },
              },
            },
          },
          defaultValue: {
            description: '默认值',
          },
          formItemProps: {
            type: 'object',
            description: '表单项属性',
            properties: {
              label: { type: 'string' },
              required: { type: 'boolean' },
              tooltip: { type: 'string' },
              extra: { type: 'string' },
            },
          },
          reactions: {
            type: 'array',
            description: '响应式规则',
            items: {
              type: 'object',
              properties: {
                dependencies: {
                  type: 'array',
                  items: { type: 'string' },
                },
                condition: { type: 'string' },
                target: { type: 'string', enum: ['visible', 'disabled', 'value', 'componentProps'] },
                value: {},
              },
            },
          },
          layout: {
            type: 'object',
            description: '布局配置',
            properties: {
              grid: {
                type: 'object',
                properties: {
                  span: { type: 'number', minimum: 1, maximum: 24 },
                  offset: { type: 'number', minimum: 0, maximum: 23 },
                },
              },
              order: { type: 'number' },
            },
          },
          customCSS: {
            type: 'string',
            description: '自定义CSS样式',
          },
          metadata: {
            type: 'object',
            description: '元数据',
            properties: {
              category: { type: 'string' },
              tags: { type: 'array', items: { type: 'string' } },
              version: { type: 'string' },
              author: { type: 'string' },
            },
          },
        },
        required: ['name', 'title', 'dataType', 'componentType', 'componentProps'],
      },
    ],
    handler: async ({ component }) => {
      try {
        // 生成唯一ID
        const id = `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

        // 添加ID和时间戳
        const newComponent: CustomComponent = {
          ...component,
          id,
          metadata: {
            ...component.metadata,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        }

        // 验证组件配置
        const validatedComponent = CustomComponentSchema.parse(newComponent)

        // 更新组件存储
        setComponentStore(prev => {
          const updated = {
            ...prev,
            components: [...prev.components, validatedComponent],
          }
          onLibraryUpdated?.(updated)
          return updated
        })

        // 触发回调
        onComponentCreated?.(validatedComponent)

        // 生成Formily Schema预览
        const formilySchema = convertToFormilySchema(validatedComponent)

        return {
          success: true,
          message: `成功创建自定义组件: ${validatedComponent.name}`,
          component: validatedComponent,
          formilySchema,
          usage: `在表单中使用该组件的方法：\n\`\`\`json\n${JSON.stringify(formilySchema, null, 2)}\n\`\`\``,
        }
      } catch (error) {
        return {
          success: false,
          message: `创建组件失败: ${error instanceof Error ? error.message : '未知错误'}`,
        }
      }
    },
  })

  // 批量创建组件
  useCopilotAction({
    name: 'createComponentLibrary',
    description: '批量创建多个自定义组件，构建完整的组件库',
    parameters: [
      {
        name: 'library',
        type: 'object',
        description: '组件库配置',
        properties: {
          name: { type: 'string', description: '组件库名称' },
          version: { type: 'string', description: '组件库版本' },
          description: { type: 'string', description: '组件库描述' },
          components: {
            type: 'array',
            description: '组件列表',
            items: {
              type: 'object',
              description: '组件配置（与createCustomComponent相同的结构）',
            },
          },
          metadata: {
            type: 'object',
            description: '组件库元数据',
            properties: {
              author: { type: 'string' },
              license: { type: 'string' },
              homepage: { type: 'string' },
              repository: { type: 'string' },
            },
          },
        },
        required: ['name', 'version', 'components'],
      },
    ],
    handler: async ({ library }) => {
      try {
        // 验证组件库配置
        const validatedLibrary = ComponentLibrarySchema.parse(library)

        // 为每个组件生成ID和时间戳
        const componentsWithIds = validatedLibrary.components.map(component => ({
          ...component,
          id: `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          metadata: {
            ...component.metadata,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        }))

        // 验证所有组件
        const validatedComponents = componentsWithIds.map(component =>
          CustomComponentSchema.parse(component)
        )

        // 更新组件存储
        setComponentStore({
          components: validatedComponents,
          library: {
            name: validatedLibrary.name,
            version: validatedLibrary.version,
            description: validatedLibrary.description,
          },
        })

        // 触发回调
        validatedComponents.forEach(component => {
          onComponentCreated?.(component)
        })

        const updatedStore = {
          components: validatedComponents,
          library: {
            name: validatedLibrary.name,
            version: validatedLibrary.version,
            description: validatedLibrary.description,
          },
        }
        onLibraryUpdated?.(updatedStore)

        // 生成所有组件的Formily Schema
        const formilySchemas = validatedComponents.map(component => ({
          componentName: component.name,
          schema: convertToFormilySchema(component),
        }))

        return {
          success: true,
          message: `成功创建组件库 "${validatedLibrary.name}"，包含 ${validatedComponents.length} 个组件`,
          library: validatedLibrary,
          components: validatedComponents,
          formilySchemas,
          summary: `组件库包含以下组件：\n${validatedComponents.map(c => `- ${c.name} (${c.componentType}): ${c.title}`).join('\n')}`,
        }
      } catch (error) {
        return {
          success: false,
          message: `创建组件库失败: ${error instanceof Error ? error.message : '未知错误'}`,
        }
      }
    },
  })

  // 更新组件
  useCopilotAction({
    name: 'updateCustomComponent',
    description: '更新已存在的自定义组件配置',
    parameters: [
      {
        name: 'componentId',
        type: 'string',
        description: '要更新的组件ID',
      },
      {
        name: 'updates',
        type: 'object',
        description: '要更新的属性（与createCustomComponent相同的结构，但所有字段都是可选的）',
      },
    ],
    handler: async ({ componentId, updates }) => {
      try {
        const componentIndex = componentStore.components.findIndex(c => c.id === componentId)
        if (componentIndex === -1) {
          return {
            success: false,
            message: `未找到ID为 ${componentId} 的组件`,
          }
        }

        // 合并更新
        const updatedComponent = {
          ...componentStore.components[componentIndex],
          ...updates,
          id: componentId, // 保持ID不变
          metadata: {
            ...componentStore.components[componentIndex].metadata,
            ...updates.metadata,
            updatedAt: new Date().toISOString(),
          },
        }

        // 验证更新后的组件
        const validatedComponent = CustomComponentSchema.parse(updatedComponent)

        // 更新组件存储
        setComponentStore(prev => {
          const newComponents = [...prev.components]
          newComponents[componentIndex] = validatedComponent
          const updated = { ...prev, components: newComponents }
          onLibraryUpdated?.(updated)
          return updated
        })

        // 触发回调
        onComponentUpdated?.(validatedComponent)

        return {
          success: true,
          message: `成功更新组件: ${validatedComponent.name}`,
          component: validatedComponent,
          formilySchema: convertToFormilySchema(validatedComponent),
        }
      } catch (error) {
        return {
          success: false,
          message: `更新组件失败: ${error instanceof Error ? error.message : '未知错误'}`,
        }
      }
    },
  })

  // 删除组件
  useCopilotAction({
    name: 'deleteCustomComponent',
    description: '删除指定的自定义组件',
    parameters: [
      {
        name: 'componentId',
        type: 'string',
        description: '要删除的组件ID',
      },
    ],
    handler: async ({ componentId }) => {
      const componentIndex = componentStore.components.findIndex(c => c.id === componentId)
      if (componentIndex === -1) {
        return {
          success: false,
          message: `未找到ID为 ${componentId} 的组件`,
        }
      }

      const componentName = componentStore.components[componentIndex].name

      // 更新组件存储
      setComponentStore(prev => {
        const newComponents = prev.components.filter(c => c.id !== componentId)
        const updated = { ...prev, components: newComponents }
        onLibraryUpdated?.(updated)
        return updated
      })

      // 触发回调
      onComponentDeleted?.(componentId)

      return {
        success: true,
        message: `成功删除组件: ${componentName}`,
      }
    },
  })

  // 列出所有组件
  useCopilotAction({
    name: 'listCustomComponents',
    description: '列出当前组件库中的所有自定义组件',
    parameters: [],
    handler: async () => {
      const components = componentStore.components

      if (components.length === 0) {
        return {
          success: true,
          message: '当前组件库为空',
          components: [],
          library: componentStore.library,
        }
      }

      const summary = components.map(component => ({
        id: component.id,
        name: component.name,
        title: component.title,
        componentType: component.componentType,
        dataType: component.dataType,
        description: component.description,
        category: component.metadata?.category,
        tags: component.metadata?.tags,
        createdAt: component.metadata?.createdAt,
        updatedAt: component.metadata?.updatedAt,
      }))

      return {
        success: true,
        message: `组件库 "${componentStore.library.name}" 包含 ${components.length} 个组件`,
        components: summary,
        library: componentStore.library,
        fullComponents: components,
      }
    },
  })

  // 生成表单Schema
  useCopilotAction({
    name: 'generateFormFromComponents',
    description: '使用选定的自定义组件生成完整的表单Schema',
    parameters: [
      {
        name: 'formConfig',
        type: 'object',
        description: '表单配置',
        properties: {
          formName: { type: 'string', description: '表单名称' },
          componentIds: {
            type: 'array',
            items: { type: 'string' },
            description: '要包含的组件ID列表',
          },
          layout: {
            type: 'object',
            description: '表单布局配置',
            properties: {
              type: { type: 'string', enum: ['vertical', 'horizontal', 'inline'] },
              labelCol: { type: 'object', properties: { span: { type: 'number' } } },
              wrapperCol: { type: 'object', properties: { span: { type: 'number' } } },
            },
          },
          submitButton: {
            type: 'object',
            description: '提交按钮配置',
            properties: {
              text: { type: 'string' },
              loading: { type: 'boolean' },
              disabled: { type: 'boolean' },
            },
          },
        },
        required: ['formName', 'componentIds'],
      },
    ],
    handler: async ({ formConfig }) => {
      try {
        const { formName, componentIds, layout, submitButton } = formConfig

        // 查找指定的组件
        const selectedComponents = componentIds.map(id => {
          const component = componentStore.components.find(c => c.id === id)
          if (!component) {
            throw new Error(`未找到ID为 ${id} 的组件`)
          }
          return component
        })

        // 生成表单Schema
        const formSchema = {
          type: 'object',
          properties: {} as any,
        }

        // 添加组件到表单Schema
        selectedComponents.forEach(component => {
          const fieldSchema = convertToFormilySchema(component)
          formSchema.properties[component.id] = fieldSchema
        })

        // 添加提交按钮
        if (submitButton) {
          formSchema.properties.submitButton = {
            type: 'void',
            'x-component': 'Button',
            'x-component-props': {
              type: 'primary',
              htmlType: 'submit',
              loading: submitButton.loading,
              disabled: submitButton.disabled,
              children: submitButton.text || '提交',
            },
          }
        }

        const result = {
          success: true,
          message: `成功生成表单 "${formName}"，包含 ${selectedComponents.length} 个组件`,
          formName,
          schema: formSchema,
          components: selectedComponents.map(c => ({
            id: c.id,
            name: c.name,
            title: c.title,
            componentType: c.componentType,
          })),
          layout,
          usage: `使用生成的表单Schema：\n\`\`\`typescript\nimport { createForm } from '@formily/core'\nimport { FormProvider, Field } from '@formily/react'\n\nconst form = createForm()\n\nconst ${formName.replace(/\\s+/g, '')}Schema = ${JSON.stringify(formSchema, null, 2)}\n\nfunction ${formName.replace(/\\s+/g, '')}() {\n  return (\n    <FormProvider form={form}>\n      <SchemaField schema={${formName.replace(/\\s+/g, '')}Schema} />\n    </FormProvider>\n  )\n}\n\`\`\``,
        }

        return result
      } catch (error) {
        return {
          success: false,
          message: `生成表单失败: ${error instanceof Error ? error.message : '未知错误'}`,
        }
      }
    },
  })

  // 导出组件库
  useCopilotAction({
    name: 'exportComponentLibrary',
    description: '导出当前组件库为JSON文件，可用于备份或分享',
    parameters: [
      {
        name: 'exportOptions',
        type: 'object',
        description: '导出选项',
        properties: {
          includeMetadata: { type: 'boolean', description: '是否包含元数据' },
          minify: { type: 'boolean', description: '是否压缩JSON' },
        },
      },
    ],
    handler: async ({ exportOptions = {} }) => {
      try {
        const { includeMetadata = true, minify = false } = exportOptions

        const exportData = {
          ...componentStore.library,
          components: componentStore.components.map(component => ({
            ...component,
            metadata: includeMetadata ? component.metadata : undefined,
          })),
          exportedAt: new Date().toISOString(),
        }

        const jsonString = JSON.stringify(exportData, null, minify ? 0 : 2)

        return {
          success: true,
          message: `成功导出组件库 "${componentStore.library.name}"`,
          exportData,
          jsonString,
          stats: {
            componentsCount: componentStore.components.length,
            exportSize: `${(jsonString.length / 1024).toFixed(2)} KB`,
          },
        }
      } catch (error) {
        return {
          success: false,
          message: `导出组件库失败: ${error instanceof Error ? error.message : '未知错误'}`,
        }
      }
    },
  })

  // 返回当前状态和工具函数
  return {
    componentStore,
    setComponentStore,

    // 工具函数
    getComponent: useCallback((id: string) =>
      componentStore.components.find(c => c.id === id), [componentStore.components]
    ),

    getComponentsByType: useCallback((componentType: string) =>
      componentStore.components.filter(c => c.componentType === componentType), [componentStore.components]
    ),

    getComponentsByCategory: useCallback((category: string) =>
      componentStore.components.filter(c => c.metadata?.category === category), [componentStore.components]
    ),

    searchComponents: useCallback((query: string) =>
      componentStore.components.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.description?.toLowerCase().includes(query.toLowerCase()) ||
        c.metadata?.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      ), [componentStore.components]
    ),

    convertToFormily: useCallback((componentId: string) => {
      const component = componentStore.components.find(c => c.id === componentId)
      return component ? convertToFormilySchema(component) : null
    }, [componentStore.components]),
  }
}