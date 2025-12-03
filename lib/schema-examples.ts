export const loginFormSchema = {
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
      ],
    },
    password: {
      type: 'string',
      title: '密码',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        type: 'password',
        placeholder: '请输入密码',
      },
      'x-validator': [
        {
          required: true,
          message: '密码不能为空',
        },
        {
          min: 6,
          message: '密码至少6位',
        },
      ],
    },
    remember: {
      type: 'boolean',
      title: '',
      'x-decorator': 'FormItem',
      'x-component': 'Checkbox',
      'x-component-props': {
        children: '记住我',
      },
    },
  },
}

export const surveyFormSchema = {
  type: 'object',
  properties: {
    name: {
      type: 'string',
      title: '姓名',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-validator': 'required',
    },
    age: {
      type: 'number',
      title: '年龄',
      'x-decorator': 'FormItem',
      'x-component': 'InputNumber',
      'x-component-props': {
        min: 1,
        max: 120,
      },
    },
    date: {
      type: 'string',
      title: '出生日期',
      'x-decorator': 'FormItem',
      'x-component': 'DatePicker',
      'x-component-props': {
        format: 'YYYY-MM-DD',
      },
    },
    satisfaction: {
      type: 'string',
      title: '满意度',
      'x-decorator': 'FormItem',
      'x-component': 'RadioGroup',
      'x-component-props': {
        options: [
          { label: '非常满意', value: '5' },
          { label: '满意', value: '4' },
          { label: '一般', value: '3' },
          { label: '不满意', value: '2' },
          { label: '非常不满意', value: '1' },
        ],
      },
    },
    feedback: {
      type: 'string',
      title: '反馈意见',
      'x-decorator': 'FormItem',
      'x-component': 'Textarea',
      'x-component-props': {
        rows: 5,
        placeholder: '请输入您的意见和建议',
      },
    },
  },
}

export const registrationFormSchema = {
  type: 'object',
  properties: {
    personalInfo: {
      type: 'object',
      title: '个人信息',
      properties: {
        firstName: {
          type: 'string',
          title: '名',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-validator': 'required',
        },
        lastName: {
          type: 'string',
          title: '姓',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-validator': 'required',
        },
        email: {
          type: 'string',
          title: '邮箱',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-validator': [
            {
              required: true,
              message: '邮箱不能为空',
            },
            {
              format: 'email',
              message: '请输入有效的邮箱',
            },
          ],
        },
        phone: {
          type: 'string',
          title: '手机号',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-validator': [
            {
              pattern: /^1[3-9]\d{9}$/,
              message: '请输入有效的手机号',
            },
          ],
        },
      },
    },
    accountInfo: {
      type: 'object',
      title: '账户信息',
      properties: {
        username: {
          type: 'string',
          title: '用户名',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-validator': [
            {
              required: true,
              message: '用户名不能为空',
            },
            {
              min: 3,
              max: 20,
              message: '用户名长度为3-20个字符',
            },
          ],
        },
        password: {
          type: 'string',
          title: '密码',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-component-props': {
            type: 'password',
          },
          'x-validator': [
            {
              required: true,
              message: '密码不能为空',
            },
            {
              min: 8,
              message: '密码至少8位',
            },
          ],
        },
        confirmPassword: {
          type: 'string',
          title: '确认密码',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
          'x-component-props': {
            type: 'password',
          },
          'x-reactions': [
            {
              dependencies: ['accountInfo.password'],
              fulfill: {
                schema: {
                  'x-validator': [
                    {
                      required: true,
                      message: '请确认密码',
                    },
                    {
                      validator: (value: string, rule: any, ctx: any) => {
                        if (value !== ctx.form.values.accountInfo?.password) {
                          return '两次密码输入不一致'
                        }
                        return ''
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
      },
    },
    preferences: {
      type: 'object',
      title: '偏好设置',
      properties: {
        notifications: {
          type: 'boolean',
          title: '通知设置',
          'x-decorator': 'FormItem',
          'x-component': 'Switch',
        },
        newsletter: {
          type: 'boolean',
          title: '订阅新闻',
          'x-decorator': 'FormItem',
          'x-component': 'Checkbox',
          'x-component-props': {
            children: '我愿意接收新闻邮件',
          },
        },
        language: {
          type: 'string',
          title: '语言',
          'x-decorator': 'FormItem',
          'x-component': 'Select',
          'x-component-props': {
            options: [
              { label: '中文', value: 'zh' },
              { label: 'English', value: 'en' },
              { label: '日本語', value: 'ja' },
            ],
          },
        },
      },
    },
  },
}

export const dynamicFormSchema = {
  type: 'object',
  properties: {
    type: {
      type: 'string',
      title: '表单类型',
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      'x-component-props': {
        options: [
          { label: '个人', value: 'personal' },
          { label: '企业', value: 'business' },
        ],
      },
    },
    personalName: {
      type: 'string',
      title: '个人姓名',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-reactions': [
        {
          dependencies: ['type'],
          fulfill: {
            state: {
              visible: '{{$deps[0] === "personal"}}',
            },
          },
        },
      ],
    },
    companyName: {
      type: 'string',
      title: '公司名称',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-reactions': [
        {
          dependencies: ['type'],
          fulfill: {
            state: {
              visible: '{{$deps[0] === "business"}}',
            },
          },
        },
      ],
    },
    taxId: {
      type: 'string',
      title: '税号',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-reactions': [
        {
          dependencies: ['type'],
          fulfill: {
            state: {
              visible: '{{$deps[0] === "business"}}',
            },
          },
        },
      ],
    },
  },
}