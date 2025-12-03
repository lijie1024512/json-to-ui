import { z } from 'zod'

// 基础属性Schema定义
const BaseComponentPropsSchema = z.object({
  className: z.string().optional().describe('CSS类名'),
  style: z.record(z.string(), z.any()).optional().describe('内联样式'),
  disabled: z.boolean().optional().describe('是否禁用'),
  placeholder: z.string().optional().describe('占位符文本'),
})

// 验证规则Schema
const ValidationRuleSchema = z.object({
  required: z.boolean().optional(),
  message: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  pattern: z.string().optional(),
  format: z.enum(['email', 'url', 'phone', 'number']).optional(),
  validator: z.string().optional().describe('自定义验证函数代码'),
})

// 选项Schema（用于Select、Radio等）
const OptionSchema = z.object({
  label: z.string().describe('选项显示文本'),
  value: z.union([z.string(), z.number(), z.boolean()]).describe('选项值'),
  disabled: z.boolean().optional().describe('是否禁用此选项'),
})

// 组件特定属性Schema
const ComponentSpecificPropsSchema = z.discriminatedUnion('componentType', [
  // 输入框
  z.object({
    componentType: z.literal('Input'),
    type: z.enum(['text', 'password', 'email', 'url', 'tel']).optional().default('text'),
    maxLength: z.number().optional(),
    minLength: z.number().optional(),
  }),

  // 数字输入框
  z.object({
    componentType: z.literal('InputNumber'),
    min: z.number().optional(),
    max: z.number().optional(),
    step: z.number().optional().default(1),
    precision: z.number().optional(),
  }),

  // 文本域
  z.object({
    componentType: z.literal('Textarea'),
    rows: z.number().optional().default(3),
    maxLength: z.number().optional(),
    autoSize: z.boolean().optional().default(false),
  }),

  // 选择器
  z.object({
    componentType: z.literal('Select'),
    options: z.array(OptionSchema).describe('选项列表'),
    multiple: z.boolean().optional().default(false),
    searchable: z.boolean().optional().default(false),
  }),

  // 单选按钮组
  z.object({
    componentType: z.literal('RadioGroup'),
    options: z.array(OptionSchema).describe('选项列表'),
    direction: z.enum(['horizontal', 'vertical']).optional().default('vertical'),
  }),

  // 复选框
  z.object({
    componentType: z.literal('Checkbox'),
    children: z.string().optional().describe('复选框文本'),
  }),

  // 开关
  z.object({
    componentType: z.literal('Switch'),
    checkedChildren: z.string().optional().describe('选中时的文本'),
    uncheckedChildren: z.string().optional().describe('未选中时的文本'),
  }),

  // 日期选择器
  z.object({
    componentType: z.literal('DatePicker'),
    format: z.string().optional().default('YYYY-MM-DD'),
    disabledDate: z.string().optional().describe('禁用日期函数代码'),
    showTime: z.boolean().optional().default(false),
  }),

  // 按钮
  z.object({
    componentType: z.literal('Button'),
    variant: z.enum(['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']).optional().default('default'),
    size: z.enum(['default', 'sm', 'lg', 'icon']).optional().default('default'),
    children: z.string().describe('按钮文本'),
    onClick: z.string().optional().describe('点击事件处理函数代码'),
  }),
])

// 响应式规则Schema
const ReactiveRuleSchema = z.object({
  dependencies: z.array(z.string()).describe('依赖的字段路径'),
  condition: z.string().describe('触发条件表达式'),
  target: z.enum(['visible', 'disabled', 'value', 'componentProps']).describe('影响的目标属性'),
  value: z.any().describe('设置的值'),
})

// 自定义组件完整Schema
export const CustomComponentSchema = z.object({
  // 基础信息
  id: z.string().describe('组件唯一标识符'),
  name: z.string().describe('组件名称'),
  title: z.string().describe('组件标题（显示在表单中）'),
  description: z.string().optional().describe('组件描述'),

  // 数据类型
  dataType: z.enum(['string', 'number', 'boolean', 'array', 'object']).describe('数据类型'),

  // 组件类型和属性
  componentType: z.string().describe('组件类型'),
  componentProps: ComponentSpecificPropsSchema,

  // 基础属性
  baseProps: BaseComponentPropsSchema.optional(),

  // 验证规则
  validators: z.array(ValidationRuleSchema).optional().describe('验证规则列表'),

  // 默认值
  defaultValue: z.any().optional().describe('默认值'),

  // 响应式规则
  reactions: z.array(ReactiveRuleSchema).optional().describe('响应式规则'),

  // 表单项装饰器属性
  formItemProps: z.object({
    label: z.string().optional().describe('表单项标签'),
    labelAlign: z.enum(['left', 'right', 'top']).optional().default('left'),
    required: z.boolean().optional().describe('是否必填（显示红色星号）'),
    tooltip: z.string().optional().describe('提示信息'),
    extra: z.string().optional().describe('额外的帮助信息'),
  }).optional(),

  // 布局信息
  layout: z.object({
    grid: z.object({
      span: z.number().min(1).max(24).optional().default(24).describe('栅格占位格数'),
      offset: z.number().min(0).max(23).optional().default(0).describe('栅格左侧间隔格数'),
    }).optional(),
    order: z.number().optional().describe('排序顺序'),
  }).optional(),

  // 自定义CSS
  customCSS: z.string().optional().describe('自定义CSS样式'),

  // 元数据
  metadata: z.object({
    category: z.string().optional().describe('组件分类'),
    tags: z.array(z.string()).optional().describe('标签'),
    version: z.string().optional().describe('组件版本'),
    author: z.string().optional().describe('组件作者'),
    createdAt: z.string().optional().describe('创建时间'),
    updatedAt: z.string().optional().describe('更新时间'),
  }).optional(),
})

export type CustomComponent = z.infer<typeof CustomComponentSchema>

// 组件库Schema（包含多个自定义组件）
export const ComponentLibrarySchema = z.object({
  name: z.string().describe('组件库名称'),
  version: z.string().describe('组件库版本'),
  description: z.string().optional().describe('组件库描述'),
  components: z.array(CustomComponentSchema).describe('组件列表'),
  metadata: z.object({
    author: z.string().optional(),
    license: z.string().optional(),
    homepage: z.string().optional(),
    repository: z.string().optional(),
  }).optional(),
})

export type ComponentLibrary = z.infer<typeof ComponentLibrarySchema>

// 将自定义组件转换为Formily JSON Schema
export function convertToFormilySchema(customComponent: CustomComponent): any {
  const {
    id,
    title,
    dataType,
    componentType,
    componentProps,
    baseProps,
    validators,
    defaultValue,
    reactions,
    formItemProps,
    customCSS,
  } = customComponent

  // 构建基础schema
  const schema: any = {
    type: dataType,
    title: formItemProps?.label || title,
    'x-decorator': 'FormItem',
    'x-component': componentType,
    'x-component-props': {
      ...componentProps,
      ...baseProps,
    },
  }

  // 添加默认值
  if (defaultValue !== undefined) {
    schema.default = defaultValue
  }

  // 添加验证规则
  if (validators && validators.length > 0) {
    schema['x-validator'] = validators.map(rule => {
      const validatorRule: any = {}
      if (rule.required) validatorRule.required = true
      if (rule.message) validatorRule.message = rule.message
      if (rule.min !== undefined) validatorRule.min = rule.min
      if (rule.max !== undefined) validatorRule.max = rule.max
      if (rule.pattern) validatorRule.pattern = new RegExp(rule.pattern)
      if (rule.format) validatorRule.format = rule.format
      if (rule.validator) {
        // 这里可以添加自定义验证器的处理逻辑
        try {
          validatorRule.validator = new Function('value', 'rule', 'ctx', rule.validator)
        } catch (error) {
          console.warn('Invalid validator function:', rule.validator)
        }
      }
      return validatorRule
    })
  }

  // 添加响应式规则
  if (reactions && reactions.length > 0) {
    schema['x-reactions'] = reactions.map(reaction => ({
      dependencies: reaction.dependencies,
      fulfill: {
        state: {
          [reaction.target]: reaction.condition,
        },
      },
    }))
  }

  // 添加表单项属性
  if (formItemProps) {
    if (formItemProps.tooltip) {
      schema['x-decorator-props'] = {
        ...schema['x-decorator-props'],
        tooltip: formItemProps.tooltip,
      }
    }
    if (formItemProps.extra) {
      schema['x-decorator-props'] = {
        ...schema['x-decorator-props'],
        extra: formItemProps.extra,
      }
    }
  }

  // 添加自定义样式
  if (customCSS) {
    schema['x-component-props'] = {
      ...schema['x-component-props'],
      className: `${schema['x-component-props']?.className || ''} custom-${id}`.trim(),
    }
  }

  return schema
}