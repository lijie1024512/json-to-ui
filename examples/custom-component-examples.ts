import { CustomComponent } from '@/lib/custom-component-schema'

// 示例1：邮箱输入框组件
export const emailInputComponent: CustomComponent = {
  id: 'email_input_001',
  name: 'EmailInput',
  title: '邮箱地址',
  description: '用于输入和验证邮箱地址的组件',
  dataType: 'string',
  componentType: 'Input',
  componentProps: {
    componentType: 'Input',
    type: 'email',
  },
  baseProps: {
    placeholder: '请输入邮箱地址',
  },
  validators: [
    {
      required: true,
      message: '请输入邮箱地址',
    },
    {
      format: 'email',
      message: '请输入有效的邮箱地址',
    },
  ],
  formItemProps: {
    label: '邮箱地址',
    required: true,
    tooltip: '用于接收重要通知的邮箱',
  },
  metadata: {
    category: '输入控件',
    tags: ['表单', '验证', '邮箱'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例2：年龄输入组件
export const ageInputComponent: CustomComponent = {
  id: 'age_input_001',
  name: 'AgeInput',
  title: '年龄',
  description: '用于输入年龄的数字输入框',
  dataType: 'number',
  componentType: 'InputNumber',
  componentProps: {
    componentType: 'InputNumber',
    min: 0,
    max: 120,
    step: 1,
  },
  baseProps: {
    placeholder: '请输入年龄',
  },
  validators: [
    {
      required: true,
      message: '请输入年龄',
    },
    {
      min: 1,
      message: '年龄必须大于0',
    },
    {
      max: 120,
      message: '年龄不能超过120岁',
    },
  ],
  formItemProps: {
    label: '年龄',
    required: true,
    extra: '请输入真实年龄（1-120岁）',
  },
  metadata: {
    category: '输入控件',
    tags: ['数字', '年龄', '验证'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例3：性别选择组件
export const genderSelectComponent: CustomComponent = {
  id: 'gender_select_001',
  name: 'GenderSelect',
  title: '性别',
  description: '用于选择性别的单选组件',
  dataType: 'string',
  componentType: 'RadioGroup',
  componentProps: {
    componentType: 'RadioGroup',
    options: [
      { label: '男', value: 'male' },
      { label: '女', value: 'female' },
      { label: '其他', value: 'other' },
    ],
    direction: 'horizontal',
  },
  validators: [
    {
      required: true,
      message: '请选择性别',
    },
  ],
  formItemProps: {
    label: '性别',
    required: true,
  },
  metadata: {
    category: '选择控件',
    tags: ['单选', '性别', '基础信息'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例4：满意度评分组件
export const satisfactionRatingComponent: CustomComponent = {
  id: 'satisfaction_rating_001',
  name: 'SatisfactionRating',
  title: '满意度评分',
  description: '用于评分的五级满意度选择器',
  dataType: 'string',
  componentType: 'Select',
  componentProps: {
    componentType: 'Select',
    options: [
      { label: '⭐⭐⭐⭐⭐ 非常满意', value: '5' },
      { label: '⭐⭐⭐⭐ 满意', value: '4' },
      { label: '⭐⭐⭐ 一般', value: '3' },
      { label: '⭐⭐ 不满意', value: '2' },
      { label: '⭐ 非常不满意', value: '1' },
    ],
  },
  baseProps: {
    placeholder: '请选择您的满意度',
  },
  formItemProps: {
    label: '满意度评分',
    tooltip: '请根据您的实际体验进行评分',
  },
  metadata: {
    category: '选择控件',
    tags: ['评分', '满意度', '反馈'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例5：生日选择组件
export const birthdayPickerComponent: CustomComponent = {
  id: 'birthday_picker_001',
  name: 'BirthdayPicker',
  title: '出生日期',
  description: '用于选择生日的日期选择器',
  dataType: 'string',
  componentType: 'DatePicker',
  componentProps: {
    componentType: 'DatePicker',
    format: 'YYYY-MM-DD',
    showTime: false,
  },
  baseProps: {
    placeholder: '选择出生日期',
  },
  validators: [
    {
      required: true,
      message: '请选择出生日期',
    },
  ],
  formItemProps: {
    label: '出生日期',
    required: true,
  },
  metadata: {
    category: '日期控件',
    tags: ['日期', '生日', '基础信息'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例6：隐私协议同意组件
export const privacyAgreementComponent: CustomComponent = {
  id: 'privacy_agreement_001',
  name: 'PrivacyAgreement',
  title: '隐私协议',
  description: '用于确认用户同意隐私协议的复选框',
  dataType: 'boolean',
  componentType: 'Checkbox',
  componentProps: {
    componentType: 'Checkbox',
    children: '我已阅读并同意《隐私政策》和《服务条款》',
  },
  validators: [
    {
      required: true,
      message: '请同意隐私政策和服务条款',
    },
  ],
  formItemProps: {
    label: '',
    required: true,
  },
  metadata: {
    category: '确认控件',
    tags: ['协议', '隐私', '同意'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例7：通知开关组件
export const notificationSwitchComponent: CustomComponent = {
  id: 'notification_switch_001',
  name: 'NotificationSwitch',
  title: '接收通知',
  description: '控制是否接收系统通知的开关',
  dataType: 'boolean',
  componentType: 'Switch',
  componentProps: {
    componentType: 'Switch',
    checkedChildren: '开启',
    uncheckedChildren: '关闭',
  },
  defaultValue: true,
  formItemProps: {
    label: '接收通知',
    tooltip: '开启后您将收到重要的系统通知',
  },
  metadata: {
    category: '开关控件',
    tags: ['通知', '设置', '开关'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 示例8：个人简介组件
export const bioTextareaComponent: CustomComponent = {
  id: 'bio_textarea_001',
  name: 'BioTextarea',
  title: '个人简介',
  description: '用于输入个人简介的多行文本框',
  dataType: 'string',
  componentType: 'Textarea',
  componentProps: {
    componentType: 'Textarea',
    rows: 4,
    maxLength: 500,
    autoSize: true,
  },
  baseProps: {
    placeholder: '请简单介绍一下自己...',
  },
  validators: [
    {
      max: 500,
      message: '个人简介不能超过500字',
    },
  ],
  formItemProps: {
    label: '个人简介',
    extra: '最多500字，简单介绍您的背景和兴趣',
  },
  metadata: {
    category: '输入控件',
    tags: ['文本', '简介', '多行'],
    version: '1.0.0',
    author: 'AI Assistant',
  },
}

// 完整的用户注册表单组件库示例
export const userRegistrationLibrary = {
  name: '用户注册表单组件库',
  version: '1.0.0',
  description: '包含用户注册表单所需的所有组件',
  components: [
    emailInputComponent,
    ageInputComponent,
    genderSelectComponent,
    birthdayPickerComponent,
    privacyAgreementComponent,
    notificationSwitchComponent,
    bioTextareaComponent,
  ],
  metadata: {
    author: 'AI Assistant',
    license: 'MIT',
    homepage: 'https://example.com/user-registration-components',
  },
}

// 客户满意度调查组件库示例
export const satisfactionSurveyLibrary = {
  name: '满意度调查组件库',
  version: '1.0.0',
  description: '用于构建客户满意度调查表单的组件集合',
  components: [
    satisfactionRatingComponent,
    {
      id: 'overall_satisfaction_001',
      name: 'OverallSatisfaction',
      title: '总体满意度',
      description: '对整体服务的满意度评价',
      dataType: 'string',
      componentType: 'RadioGroup',
      componentProps: {
        componentType: 'RadioGroup',
        options: [
          { label: '非常满意', value: 'very_satisfied' },
          { label: '满意', value: 'satisfied' },
          { label: '一般', value: 'neutral' },
          { label: '不满意', value: 'dissatisfied' },
          { label: '非常不满意', value: 'very_dissatisfied' },
        ],
        direction: 'vertical',
      },
      validators: [{ required: true, message: '请选择总体满意度' }],
      formItemProps: { label: '总体满意度', required: true },
      metadata: {
        category: '调查控件',
        tags: ['满意度', '评价', '调查'],
        version: '1.0.0',
        author: 'AI Assistant',
      },
    } as CustomComponent,
    {
      id: 'feedback_textarea_001',
      name: 'FeedbackTextarea',
      title: '意见反馈',
      description: '详细的意见和建议输入框',
      dataType: 'string',
      componentType: 'Textarea',
      componentProps: {
        componentType: 'Textarea',
        rows: 6,
        maxLength: 1000,
        autoSize: true,
      },
      baseProps: {
        placeholder: '请详细描述您的意见和建议...',
      },
      validators: [{ max: 1000, message: '反馈内容不能超过1000字' }],
      formItemProps: {
        label: '意见反馈',
        extra: '您的宝贵意见将帮助我们改进服务质量',
      },
      metadata: {
        category: '输入控件',
        tags: ['反馈', '意见', '建议'],
        version: '1.0.0',
        author: 'AI Assistant',
      },
    } as CustomComponent,
    {
      id: 'recommend_switch_001',
      name: 'RecommendSwitch',
      title: '推荐给朋友',
      description: '是否愿意推荐给朋友的开关',
      dataType: 'boolean',
      componentType: 'Switch',
      componentProps: {
        componentType: 'Switch',
        checkedChildren: '愿意',
        uncheckedChildren: '不愿意',
      },
      formItemProps: {
        label: '是否愿意推荐给朋友',
        tooltip: '您的推荐是对我们最好的认可',
      },
      metadata: {
        category: '开关控件',
        tags: ['推荐', '朋友', '认可'],
        version: '1.0.0',
        author: 'AI Assistant',
      },
    } as CustomComponent,
  ],
  metadata: {
    author: 'AI Assistant',
    license: 'MIT',
    homepage: 'https://example.com/satisfaction-survey-components',
  },
}

// 导出所有示例
export const allExampleComponents = [
  emailInputComponent,
  ageInputComponent,
  genderSelectComponent,
  satisfactionRatingComponent,
  birthdayPickerComponent,
  privacyAgreementComponent,
  notificationSwitchComponent,
  bioTextareaComponent,
]

export const allExampleLibraries = [
  userRegistrationLibrary,
  satisfactionSurveyLibrary,
]