'use client'

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// 动态导入 Babel（懒加载，减少初始编译时间）
let Babel: any = null

const loadBabel = () =>
  import('@babel/standalone' as any).then((m) => {
    Babel = m.default || m
    return Babel
  })

// 创建安全的执行环境
function createSafeEnvironment(props: any = {}) {
  return {
    // React 核心功能
    React,
    useState,
    useEffect,
    useMemo,
    useCallback,
    useRef,
    
    // shadcn/ui 组件
    Button,
    Input,
    Textarea,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Checkbox,
    RadioGroup,
    RadioGroupItem,
    Label,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Badge,
    Alert,
    AlertDescription,
    Switch,
    
    // 工具函数
    cn,
    
    // 常用 JavaScript 功能
    console,
    Math,
    Date,
    JSON,
    Object,
    Array,
    String,
    Number,
    Boolean,
    
    // 传入的 props
    ...props
  }
}

// 代码安全检查
function validateCode(code: string): { isValid: boolean; error?: string } {
  const dangerousPatterns = [
    { pattern: /eval\s*\(/, message: '不允许使用 eval' },
    { pattern: /Function\s*\(/, message: '不允许使用 Function 构造器' },
    { pattern: /window\s*\./, message: '不允许访问 window 对象' },
    { pattern: /document\s*\./, message: '不允许访问 document 对象' },
    { pattern: /global\s*\./, message: '不允许访问 global 对象' },
    { pattern: /process\s*\./, message: '不允许访问 process 对象' },
    { pattern: /__dirname|__filename/, message: '不允许访问文件系统' },
    { pattern: /require\s*\(/, message: '不允许使用 require' },
    { pattern: /import\s+.*\s+from/, message: '不允许使用 import 语句' },
    { pattern: /fetch\s*\(/, message: '不允许使用 fetch' },
    { pattern: /XMLHttpRequest/, message: '不允许使用 XMLHttpRequest' },
    { pattern: /localStorage|sessionStorage/, message: '不允许访问存储 API' },
    { pattern: /alert\s*\(|confirm\s*\(|prompt\s*\(/, message: '不允许使用浏览器对话框' }
  ]

  for (const { pattern, message } of dangerousPatterns) {
    if (pattern.test(code)) {
      return { isValid: false, error: message }
    }
  }

  return { isValid: true }
}

// 极简 Babel JSX 编译
function compileJSXCode(jsxCode: string): string {
  if (!Babel) {
    throw new Error('Babel 未加载，无法编译 JSX')
  }
  
  try {
    // 最简单的 Babel 配置，让 Babel 自己处理所有问题
    const result = Babel.transform(jsxCode, {
      presets: [
        ['react', { 
          runtime: 'classic',
          pragma: 'React.createElement',
          pragmaFrag: 'React.Fragment'
        }]
      ],
      plugins: []
    })
    
    return result.code || ''
  } catch (error) {
    console.error('JSX 编译失败:', error)
    console.log('原始代码:', jsxCode)
    
    // 如果还是失败，直接抛出错误让用户知道具体问题
    throw new Error(`Babel 编译错误: ${error instanceof Error ? error.message : '未知错误'}。请检查 JSX 语法是否正确。`)
  }
}

// 执行编译后的组件代码
function executeCompiledComponent(code: string, props: any = {}): React.ComponentType<any> {
  try {
    // 验证代码安全性
    // const validation = validateCode(code)
    // if (!validation.isValid) {
    //   throw new Error(validation.error)
    // }

    // 创建安全的执行环境
    const environment = createSafeEnvironment(props)
    
    // 使用 Babel 编译 JSX
    const compiledCode = compileJSXCode(code)
    
    // 构建完整的可执行代码
    const fullCode = `
      "use strict";
      ${Object.keys(environment).map(key => `const ${key} = arguments[0].${key};`).join('\n')}
      
      ${compiledCode}
      
      // 返回组件函数
      return typeof Component !== 'undefined' ? Component : 
             typeof CustomComponent !== 'undefined' ? CustomComponent : 
             (() => React.createElement('div', null, '组件未定义'));
    `
    
    // 执行编译后的代码
    const executeFunction = new Function(fullCode)
    const GeneratedComponent = executeFunction(environment)
    
    if (typeof GeneratedComponent !== 'function') {
      throw new Error('生成的代码不是有效的 React 组件函数')
    }
    
    return GeneratedComponent
    
  } catch (error) {
    console.error('组件执行错误:', error)
    
    // 返回错误组件
    return (props: any) => (
      <Alert variant="destructive" className="m-2">
        <AlertDescription>
          组件执行错误: {error instanceof Error ? error.message : '未知错误'}
        </AlertDescription>
        <details className="mt-2">
          <summary className="cursor-pointer text-xs text-gray-600">查看详细信息</summary>
          <pre className="text-xs mt-2 p-2 bg-gray-100 rounded overflow-auto max-h-32 border">
            {code}
          </pre>
        </details>
      </Alert>
    )
  }
}

// 主要的代码执行函数
function executeGeneratedCode(code: string, className?: string) {
  try {
    // 如果有 Babel，使用完整的 JSX 编译
    if (Babel) {
      const GeneratedComponent = executeCompiledComponent(code, { className })
      return React.createElement(GeneratedComponent, { className })
    }
    
    // 备用方案：使用简单解析器
    console.warn('使用备用解析器，功能可能受限')
    return parseAndRenderJSX(code, className)
    
  } catch (error) {
    console.error('代码执行错误:', error)
    return (
      <Alert variant="destructive" className="m-2">
        <AlertDescription>
          代码执行错误: {error instanceof Error ? error.message : '未知错误'}
        </AlertDescription>
        <details className="mt-2">
          <summary className="cursor-pointer text-xs">查看错误详情</summary>
          <div className="text-xs mt-2 p-2 bg-gray-100 rounded border">
            <div className="mb-2"><strong>错误信息:</strong> {error instanceof Error ? error.message : '未知错误'}</div>
            <div><strong>代码:</strong></div>
            <pre className="mt-1 overflow-auto max-h-24">{code}</pre>
          </div>
        </details>
      </Alert>
    )
  }
}

// 备用 JSX 解析器（当 Babel 不可用时）
function parseAndRenderJSX(code: string, className?: string): React.ReactNode {
  try {
    console.warn('使用备用 JSX 解析器，功能有限')
    
    // 显示无法完全解析的提示
    return (
      <div className={cn("p-4 border-2 border-dashed border-orange-300 rounded-lg bg-orange-50", className)}>
        <div className="text-center">
          <h4 className="text-orange-800 font-medium mb-2">⚠️ 备用解析器模式</h4>
          <p className="text-sm text-orange-700 mb-4">
            Babel 未加载，使用有限的解析功能。建议安装 @babel/standalone 以获得完整功能。
          </p>
          <details>
            <summary className="cursor-pointer text-xs text-orange-600 hover:text-orange-800">查看原始代码</summary>
            <pre className="text-xs mt-2 p-3 bg-white rounded border overflow-auto max-h-32 text-left">
              {code}
            </pre>
          </details>
        </div>
      </div>
    )
    
  } catch (error) {
    return (
      <Alert variant="destructive" className="m-2">
        <AlertDescription>
          解析错误: {error instanceof Error ? error.message : '未知错误'}
        </AlertDescription>
      </Alert>
    )
  }
}

// 通用自定义组件接口
export interface UniversalCustomComponentProps {
  description: string // 用户描述
  generatedCode?: string // AI 生成的 JSX 代码
  className?: string // 外层容器类名
  onError?: (error: Error) => void // 错误回调
  [key: string]: any // 其他 props 传递给生成的组件
}

// 通用自定义组件 - 完整功能版（支持 JSX 编译）
export const UniversalCustomComponent: React.FC<UniversalCustomComponentProps> = ({
  description,
  generatedCode,
  className,
  onError,
}) => {
  const [error, setError] = useState<string>('')
  const [babelReady, setBabelReady] = useState(!!Babel)

  // 异步加载 Babel
  useEffect(() => {
    if (!Babel) {
      loadBabel()
        .then(() => setBabelReady(true))
        .catch(() => setBabelReady(false))
    }
  }, [])

  // 错误处理
  const handleError = useCallback((err: Error) => {
    const errorMessage = err.message
    setError(errorMessage)
    onError?.(err)
    console.error('UniversalCustomComponent 错误:', err)
  }, [onError])

  // 使用 useMemo 缓存渲染结果，避免无限重新渲染
  const renderedComponent = useMemo(() => {
    if (!generatedCode) {
      return null
    }

    // 等待 Babel 加载完成
    if (!babelReady && !Babel) {
      return null
    }

    try {
      const result = executeGeneratedCode(generatedCode, className)
      return result as React.ReactElement
    } catch (err) {
      handleError(err instanceof Error ? err : new Error('组件渲染失败'))
      return null
    }
  }, [generatedCode, className, handleError, babelReady])

  // 清除错误状态
  useEffect(() => {
    if (generatedCode && error) {
      setError('')
    }
  }, [generatedCode, error])

  // 如果有渲染结果，返回它
  if (renderedComponent) {
    return renderedComponent
  }

  // 如果有错误，显示错误信息
  if (error) {
    return (
      <Alert variant="destructive" className={cn("m-2", className)}>
        <AlertDescription>
          {error}
        </AlertDescription>
      </Alert>
    )
  }

  // 没有生成代码时的占位符
  return (
    <div className={cn("p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50", className)}>
      <div className="text-center">
        <div className="text-4xl mb-3">⚡</div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">通用自定义组件</h3>
        <p className="text-sm text-gray-500 mb-1">描述: {description}</p>
        <p className="text-xs text-gray-400">等待 AI 生成 JSX 代码...</p>
        
        {babelReady ? (
          <div className="mt-3 text-xs text-green-600">
            ✅ Babel 编译器已就绪，支持完整 JSX 功能
          </div>
        ) : (
          <div className="mt-3 text-xs text-blue-600">
            ⏳ Babel 编译器加载中...
          </div>
        )}
      </div>
    </div>
  )
}

export default UniversalCustomComponent
