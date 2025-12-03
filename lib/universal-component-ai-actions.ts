import { useCopilotAction } from '@copilotkit/react-core'
import { useFormSchema } from '@/contexts/form-schema-context'

// AI 通用组件生成的提示词
export const UNIVERSAL_COMPONENT_PROMPT = `
你是一个专业的前端开发专家，专门帮助用户创建自定义UI组件。

## 组件生成规范

### 组件功能：
你需要根据用户的自然语言描述，生成对应的 React JSX 代码，可以使用以下组件和元素：

### 可用的 shadcn/ui 组件：
- Button, Input, Textarea, Select, Checkbox, RadioGroup, Label
- Card, CardContent, CardHeader, CardTitle, Badge, Alert

### 可用的 HTML 元素：
- div, span, p, h1, h2, h3, h4, h5, h6, button, input, textarea, select, option
- label, img, a, ul, ol, li, form, table, thead, tbody, tr, td, th

### 样式系统：
- 使用 Tailwind CSS 类名进行样式设置
- 使用 cn 函数合并类名
- 支持响应式设计

### 代码结构：
**必须使用完整的函数组件格式，支持 React Hooks 和事件处理：**

\`\`\`jsx
function Component(props) {
  const { className, ...otherProps } = props;
  
  // React Hooks 和状态管理
  const [state, setState] = useState(初始值);
  
  // 事件处理函数
  const handleEvent = () => {
    setState(新值);
    console.log('事件处理');
  };
  
  return (
    <div className={cn("基础样式", className)}>
      {/* 真实的 JSX 内容 */}
      <Button onClick={handleEvent}>按钮</Button>
    </div>
  );
}
\`\`\`

### 示例1：基础布局组件
用户描述："最外层是个div,背景是pink,然后里面是三行三列，第一行是h1我是h1，第二行是名字是按钮的按钮组件，第三行是随便数据的下拉框"

生成代码：
\`\`\`jsx
function Component(props) {
  const { className } = props;
  const [selectedValue, setSelectedValue] = useState('');
  
  return (
    <div className={cn("p-6 bg-pink-200 rounded-lg", className)}>
      <div className="grid grid-cols-3 gap-4">
        <h1 className="text-2xl font-bold text-pink-800">我是h1</h1>
        <h1 className="text-2xl font-bold text-pink-800">我是h1</h1>
        <h1 className="text-2xl font-bold text-pink-800">我是h1</h1>
        
        <Button className="bg-pink-600 hover:bg-pink-700 text-white">
          按钮
        </Button>
        <Button className="bg-pink-600 hover:bg-pink-700 text-white">
          按钮
        </Button>
        <Button className="bg-pink-600 hover:bg-pink-700 text-white">
          按钮
        </Button>
        
        <Select value={selectedValue} onValueChange={setSelectedValue}>
          <SelectTrigger>
            <SelectValue placeholder="选择数据" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="data1">随便数据1</SelectItem>
            <SelectItem value="data2">随便数据2</SelectItem>
            <SelectItem value="data3">随便数据3</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="选择数据" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="data1">随便数据1</SelectItem>
            <SelectItem value="data2">随便数据2</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="选择数据" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="data1">随便数据1</SelectItem>
            <SelectItem value="data2">随便数据2</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
\`\`\`

### 示例2：带状态的计数器
\`\`\`jsx
function Component(props) {
  const { className } = props;
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  
  const handleIncrement = () => {
    setCount(prev => prev + 1);
    setMessage(\`点击了 \${count + 1} 次\`);
  };
  
  const handleReset = () => {
    setCount(0);
    setMessage('已重置');
  };
  
  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle>智能计数器</CardTitle>
        <CardDescription>当前计数: {count}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{count}</div>
            {message && <p className="text-sm text-gray-600">{message}</p>}
          </div>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => setCount(count - 1)} variant="outline">
              减一
            </Button>
            <Button onClick={handleIncrement}>
              加一
            </Button>
            <Button onClick={handleReset} variant="destructive">
              重置
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
\`\`\`

Important Notes:
- Must use complete function Component(props) format
- Support all React Hooks: useState, useEffect, useMemo, useCallback, useRef
- Support all event handlers: onClick, onChange, onSubmit, etc.
- Can create complex interaction logic and state management
- Use real JSX syntax, will be compiled by Babel

You can now create any complex React component!
`

// 使用通用组件 AI 功能的 Hook
export function useUniversalComponentAIActions() {
  const { schema, setSchema } = useFormSchema()

  // AI 生成通用自定义组件
  useCopilotAction({
    name: "addUniversalCustomComponent",
    description: `${UNIVERSAL_COMPONENT_PROMPT}

根据用户的自然语言描述，添加一个通用自定义组件到当前表单中。

重要说明：
1. 严格按照上述组件规范生成 JSX 代码
2. 代码必须是完整的、可执行的 React JSX
3. 使用 Tailwind CSS 进行样式设置
4. 确保代码的安全性和可维护性
5. 支持常见的 UI 元素和布局需求`,

    parameters: [
      {
        name: "description",
        type: "string",
        description: "用户对自定义组件的详细需求描述，例如：'创建一个红色按钮，旁边有个输入框，下面是一行文字说明'",
        required: true,
      },
      {
        name: "fieldName",
        type: "string",
        description: "表单字段的名称，使用 camelCase 命名，例如：'customButton'、'userInfo'",
        required: true,
      },
      {
        name: "fieldTitle",
        type: "string",
        description: "表单字段的显示标题，例如：'自定义按钮'、'用户信息'",
        required: true,
      },
      {
        name: "generatedCode",
        type: "string",
        description: "根据用户描述生成的完整 React JSX 代码，必须是有效的 JSX 代码，不包含任何说明文字",
        required: true,
      }
    ],

    handler: async ({ description, fieldName, fieldTitle, generatedCode }) => {
                // 清理和验证代码
      let cleanedCode = generatedCode.trim()
      try {
        console.log('🤖 生成通用自定义组件:', {
          description,
          fieldName,
          fieldTitle,
          codeLength: generatedCode.length,
          cleanedCode: cleanedCode
        })


        
        // 移除可能的 markdown 代码块标记
        // cleanedCode = cleanedCode.replace(/```jsx?\s*/g, '').replace(/```\s*$/g, '')
        // cleanedCode = cleanedCode.replace(/```/g, '')

        // 基本的代码验证
        if (!cleanedCode.includes('return')) {
          return `❌ 代码格式错误：生成的代码必须包含 return 语句`
        }

        // 创建新的表单字段
        const newField = {
          type: 'string',
          title: fieldTitle,
          'x-decorator': 'FormItem',
          'x-component': 'UniversalCustomComponent',
          'x-component-props': {
            description: description,
            generatedCode: cleanedCode
          }
        }

        // 更新 schema
        const updatedSchema = {
          ...schema,
          properties: {
            ...schema.properties,
            [fieldName]: newField
          }
        }

        setSchema(updatedSchema)

        return `✅ 成功添加通用自定义组件！

🎨 **字段名称**: ${fieldName}
📝 **需求描述**: ${description}
🏷️ **显示标题**: ${fieldTitle}

📋 **组件已添加到表单中**:
- 字段名: ${fieldName}
- 组件类型: UniversalCustomComponent
- 描述: ${description}

💡 **下一步**:
- 您可以在右侧表单预览中查看效果
- 继续添加更多组件或调整现有组件`

      } catch (error) {
        console.error('生成通用自定义组件时出错:', error)
        return `❌ 生成失败: ${error instanceof Error ? error.message : String(error)}

💡 **建议**:
- 检查组件描述是否清晰具体
- 确保字段名称使用有效的标识符
- 重新描述组件需求，使用更具体的描述`
      }
    },
  })

}
