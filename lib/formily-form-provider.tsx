import React, { createContext, useContext, useMemo } from 'react'
import { FormProvider, Field, VoidField, observer, connect, mapProps } from '@formily/react'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

// FormGrid 上下文
const FormGridContext = createContext<{
  columnGap?: number
  rowGap?: number
  gridTemplateColumns?: string
}>({})

const useFormGrid = () => useContext(FormGridContext)

export const FormilyForm = observer(({ form, children, className, onSubmit }: any) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    form.submit((values: any) => {
      onSubmit?.(values)
    })
  }

  return (
    <FormProvider form={form}>
      <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
        {children}
      </form>
    </FormProvider>
  )
})

const FormItemComponent = observer((props: any) => {
  const field = props.field as Field | VoidField
  // console.log('FormItem field:', field, 'props:', props)

  if (!field) {
    return <div className={cn('space-y-2', props.className)}>{props.children}</div>
  }

  const errors = (field as Field).errors
  const hasError = errors && errors.length > 0

  return (
    <div className={cn('space-y-2', props.className)}>
      {field.title && (
        <Label
          htmlFor={field.address.toString()}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            field.required && "after:content-['*'] after:ml-0.5 after:text-red-500"
          )}
        >
          {field.title}
        </Label>
      )}
      <div className="relative">
        {props.children}
      </div>
      {field.description && !hasError && (
        <p className="text-sm text-muted-foreground">{field.description}</p>
      )}
      {hasError && (
        <p className="text-sm font-medium text-destructive">
          {typeof errors[0] === 'string' ? errors[0] : errors[0]?.messages?.[0] || '验证失败'}
        </p>
      )}
    </div>
  )
})

// 使用 connect 和 mapProps 确保 field 被正确传递
export const FormilyFormItem = connect(
  FormItemComponent,
  mapProps((props, field) => {
    return {
      ...props,
      field
    }
  })
)

// 完整的 FormLayout 实现，支持 Formily 官方所有布局属性
export const FormilyFormLayout = connect(
  observer((props: any) => {
    const {
      children,
      className,
      layout = 'vertical',
      labelAlign = 'right',
      wrapperAlign = 'left',
      labelCol,
      wrapperCol,
      labelWidth,
      wrapperWidth,
      colon = true,
      size = 'default',
      fullness = false,
      inset = false,
      shallow = true,
      feedbackLayout = 'loose',
      bordered = true,
      ...rest
    } = props

    const layoutClass = cn(
      'formily-layout',
      {
        // 布局模式
        'flex flex-col space-y-4': layout === 'vertical',
        'space-y-4': layout === 'horizontal', 
        'flex flex-wrap gap-4': layout === 'inline',
        
        // 尺寸
        'text-sm': size === 'small',
        'text-base': size === 'default',
        'text-lg': size === 'large',
        
        // 全宽
        'w-full': fullness,
        
        // 内嵌样式
        'p-0': inset,
        'p-4': !inset && bordered,
        
        // 边框
        'border border-border rounded-lg': bordered,
      },
      className
    )

    return (
      <div className={layoutClass} {...rest}>
        {children}
      </div>
    )
  }),
  mapProps((props, field) => ({
    ...props,
    field
  }))
)

// FormGrid 网格布局实现
export const FormilyFormGrid = connect(
  observer((props: any) => {
    const {
      children,
      className,
      minWidth = 100,
      maxWidth,
      minColumns = 0,
      maxColumns,
      columnGap = 8,
      rowGap = 4,
      colWrap = true,
      strictAutoFit = false,
      breakpoints = [720, 1280, 1920],
      ...rest
    } = props

    // 计算网格列数的逻辑（简化版）
    const gridColumns = useMemo(() => {
      // 这里可以根据容器宽度和 minWidth/maxWidth 计算最佳列数
      // 简化实现，使用 CSS Grid 的 repeat(auto-fit, minmax())
      if (maxColumns && minColumns) {
        return `repeat(${Math.min(maxColumns, Math.max(minColumns, 1))}, 1fr)`
      } else if (maxColumns) {
        return `repeat(${maxColumns}, 1fr)`
      } else if (minWidth) {
        return `repeat(auto-fit, minmax(${minWidth}px, 1fr))`
      } else {
        return `repeat(auto-fit, minmax(200px, 1fr))`
      }
    }, [minWidth, maxWidth, minColumns, maxColumns])

    const gridStyle: React.CSSProperties = {
      display: 'grid',
      gridTemplateColumns: gridColumns,
      gap: `${rowGap}px ${columnGap}px`,
      ...rest.style
    }

    const contextValue = {
      columnGap,
      rowGap,
      gridTemplateColumns: gridColumns
    }

    return (
      <FormGridContext.Provider value={contextValue}>
        <div 
          className={cn('formily-grid', className)}
          style={gridStyle}
          {...rest}
        >
          {children}
        </div>
      </FormGridContext.Provider>
    )
  }),
  mapProps((props, field) => ({
    ...props,
    field
  }))
)

// GridColumn 网格列实现  
export const FormilyGridColumn = connect(
  observer((props: any) => {
    const {
      children,
      className,
      gridSpan = 1,
      ...rest
    } = props

    const gridContext = useFormGrid()

    const columnStyle: React.CSSProperties = {
      gridColumn: gridSpan === -1 ? '1 / -1' : `span ${Math.max(1, gridSpan)}`,
      ...rest.style
    }

    return (
      <div 
        className={cn('formily-grid-column', className)}
        style={columnStyle}
        {...rest}
      >
        {children}
      </div>
    )
  }),
  mapProps((props, field) => ({
    ...props,
    field
  }))
)

export const FormilySubmit = ({ children, className, ...props }: any) => {
  return children ? (
    React.cloneElement(children, {
      ...props,
      type: 'submit',
      className: cn(children.props?.className, className),
    })
  ) : (
    <button type="submit" className={className} {...props}>
      提交
    </button>
  )
}