import React from 'react'
import { connect, mapProps, mapReadPretty } from '@formily/react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button, buttonVariants } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Slider } from '@/components/ui/slider'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from '@/components/ui/table'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel } from '@/components/ui/alert-dialog'
import { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command'
import { CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { FormilyFormItem, FormilyFormLayout, FormilyFormGrid, FormilyGridColumn } from './formily-form-provider'
// import UniversalCustomComponent from './universal-custom-component'

// 创建一个简单的数字输入组件
const NumberInput = (props: any) => {
  const { value, onChange, min, max, placeholder, disabled, ...rest } = props

  // 过滤掉可能的数字键和其他无效的 HTML 属性
  const filteredProps = Object.keys(rest).reduce((acc, key) => {
    // 排除数字键和一些 Formily 内部属性
    if (!/^\d+$/.test(key) && !key.startsWith('_') && key !== 'field') {
      acc[key] = rest[key]
    }
    return acc
  }, {} as any)

  return (
    <Input
      type="number"
      value={value || ''}
      onChange={(e) => onChange?.(e.target.value ? Number(e.target.value) : undefined)}
      min={min}
      max={max}
      placeholder={placeholder}
      disabled={disabled}
      {...filteredProps}
    />
  )
}

// 创建 shadcn 日期选择器组件
const DatePickerComponent = (props: any) => {
  const { value, onChange, placeholder = '选择日期', disabled, ...rest } = props
  const [open, setOpen] = React.useState(false)

  // 将字符串转换为 Date 对象
  const dateValue = value ? new Date(value) : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal",
            !dateValue && "text-muted-foreground"
          )}
          disabled={disabled}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {dateValue ? format(dateValue, 'PPP', { locale: zhCN }) : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={dateValue}
          onSelect={(date) => {
            if (date) {
              // 转换为 ISO 字符串格式
              onChange?.(format(date, 'yyyy-MM-dd'))
              setOpen(false)
            }
          }}
          initialFocus
          disabled={disabled}
        />
      </PopoverContent>
    </Popover>
  )
}

export const FormilyInput = connect(
  (props: any) => {
    const {
      value = '',
      onChange,
      placeholder,
      disabled = false,
      type = 'text',
      maxLength,
      minLength,
      readOnly = false,
      required = false,
      className,
      id,
      autoComplete,
      autoFocus = false,
      ...rest
    } = props

    return (
      <Input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        className={cn(className)} // 确保 TailwindCSS 类名正确应用
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        {...rest}
      />
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value || '',
      placeholder: props.placeholder,
      disabled: field?.disabled || props.disabled || false,
      type: props.type || 'text',
      maxLength: props.maxLength,
      minLength: props.minLength,
      readOnly: field?.readOnly || props.readOnly || false,
      required: props.required || false,
      className: props.className || props.class,
      id: props.id || `input-${Math.random().toString(36).substr(2, 9)}`,
      autoComplete: props.autoComplete,
      autoFocus: props.autoFocus || false,
      ...props,
    }
  }),
  mapReadPretty((props) => <span>{props.value}</span>)
)

export const FormilyTextarea = connect(
  (props: any) => {
    const {
      value = '',
      onChange,
      placeholder,
      disabled = false,
      rows = 4,
      maxLength,
      minLength,
      readOnly = false,
      required = false,
      className,
      id,
      autoFocus = false,
      resize = true,
      ...rest
    } = props

    return (
      <Textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        rows={rows}
        maxLength={maxLength}
        minLength={minLength}
        className={cn(
          !resize && 'resize-none',
          className
        )}
        autoFocus={autoFocus}
        {...rest}
      />
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value || '',
      placeholder: props.placeholder,
      disabled: field?.disabled || props.disabled || false,
      rows: props.rows || 4,
      maxLength: props.maxLength,
      minLength: props.minLength,
      readOnly: field?.readOnly || props.readOnly || false,
      required: props.required || false,
      className: props.className || props.class,
      id: props.id || `textarea-${Math.random().toString(36).substr(2, 9)}`,
      autoFocus: props.autoFocus || false,
      resize: props.resize !== false,
      ...props,
    }
  }),
  mapReadPretty((props) => <span className="whitespace-pre-wrap">{props.value}</span>)
)

export const FormilySelect = connect(
  (props: any) => {
    const { 
      value, 
      onChange, 
      options = [], 
      placeholder = '请选择', 
      disabled = false,
      multiple = false,
      searchable = false,
      className
    } = props
    
    // 确保 value 是字符串类型
    const stringValue = value ? String(value) : undefined

    return (
      <Select 
        value={stringValue} 
        onValueChange={onChange} 
        disabled={disabled}
      >
        <SelectTrigger className={cn("w-full", className)}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option: any) => (
            <SelectItem 
              key={option.value} 
              value={String(option.value)}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value,
      options: props.options || [],
      placeholder: props.placeholder || '请选择',
      disabled: field?.disabled || props.disabled || false,
      multiple: props.multiple || false,
      searchable: props.searchable || false,
      className: props.className || props.class,
      ...props,
    }
  })
)

export const FormilyCheckbox = connect(
  (props: any) => {
    const { 
      value = false, 
      onChange, 
      children, 
      disabled = false,
      required = false,
      className,
      id
    } = props
    
    return (
      <div className={cn("flex items-center space-x-2", className)}>
        <Checkbox
          id={id}
          checked={value}
          onCheckedChange={onChange}
          disabled={disabled}
          required={required}
        />
        {children && <Label htmlFor={id}>{children}</Label>}
      </div>
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value || false,
      children: props.children || props.title,
      disabled: field?.disabled || props.disabled || false,
      required: props.required || false,
      className: props.className || props.class,
      id: props.id || `checkbox-${Math.random().toString(36).substr(2, 9)}`,
      ...props,
    }
  })
)

export const FormilyRadioGroup = connect(
  (props: any) => {
    const { 
      value, 
      onChange, 
      options = [], 
      disabled = false,
      orientation = 'vertical',
      className
    } = props
    
    return (
      <RadioGroup 
        value={value} 
        onValueChange={onChange} 
        disabled={disabled}
        className={cn(
          orientation === 'horizontal' ? 'flex flex-row space-x-4' : 'flex flex-col space-y-2',
          className
        )}
      >
        {options.map((option: any) => {
          const optionId = `radio-${option.value}-${Math.random().toString(36).substr(2, 9)}`
          return (
          <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem 
                value={option.value} 
                id={optionId}
                disabled={disabled || option.disabled}
              />
              <Label htmlFor={optionId}>{option.label}</Label>
          </div>
          )
        })}
      </RadioGroup>
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value,
      options: props.options || [],
      disabled: field?.disabled || props.disabled || false,
      orientation: props.orientation || 'vertical',
      className: props.className || props.class,
      ...props,
    }
  })
)

export const FormilySwitch = connect(
  (props: any) => {
    const { 
      value = false, 
      onChange, 
      disabled = false,
      required = false,
      className,
      id
    } = props
    
    return (
      <Switch
        id={id}
        checked={value}
        onCheckedChange={onChange}
        disabled={disabled}
        required={required}
        className={className}
      />
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value || false,
      disabled: field?.disabled || props.disabled || false,
      required: props.required || false,
      className: props.className || props.class,
      id: props.id || `switch-${Math.random().toString(36).substr(2, 9)}`,
      ...props,
    }
  })
)

export const FormilyDatePicker = connect(
  DatePickerComponent,
  mapProps((props, field) => {
    return {
      ...props,
      disabled: field?.disabled || props.disabled,
    }
  }),
  mapReadPretty((props) => {
    const dateValue = props.value ? new Date(props.value) : undefined
    return <span>{dateValue ? format(dateValue, 'PPP', { locale: zhCN }) : '-'}</span>
  })
)

export const FormilyInputNumber = connect(
  NumberInput,
  mapProps((props, field) => {
    return {
      ...props,
      disabled: field?.disabled || props.disabled,
    }
  })
)

export const FormilySlider = connect(
  (props: any) => {
    const { 
      value, 
      onChange, 
      min = 0, 
      max = 100, 
      step = 1, 
      disabled = false,
      className,
      showValue = true,
      marks,
      orientation = 'horizontal'
    } = props
    
    const currentValue = value !== undefined ? value : min
    
    return (
      <div className="w-full space-y-2">
      <Slider
          value={[currentValue]}
        onValueChange={(values) => onChange?.(values[0])}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
          className={cn("w-full", className)}
          orientation={orientation}
        />
        {showValue && (
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{min}</span>
            <span className="font-medium">{currentValue}</span>
            <span>{max}</span>
          </div>
        )}
        {marks && (
          <div className="flex justify-between text-xs text-muted-foreground">
            {Object.entries(marks).map(([key, label]) => (
              <span key={key}>{String(label)}</span>
            ))}
          </div>
        )}
      </div>
    )
  },
  mapProps((props, field) => {
    return {
      value: props.value !== undefined ? props.value : props.min || 0,
      min: props.min || 0,
      max: props.max || 100,
      step: props.step || 1,
      disabled: field?.disabled || props.disabled || false,
      className: props.className || props.class,
      showValue: props.showValue !== false,
      marks: props.marks,
      orientation: props.orientation || 'horizontal',
      ...props,
    }
  }),
  mapReadPretty((props) => <span>{props.value}</span>)
)

export const FormilyProgress = connect(
  (props: any) => {
    const { value = 0, max = 100 } = props
    const percentage = Math.round((value / max) * 100)
    return (
      <div className="w-full space-y-2">
        <Progress value={percentage} className="w-full" />
        <div className="text-xs text-muted-foreground text-center">
          {percentage}%
        </div>
      </div>
    )
  },
  mapProps((props, field) => {
    return {
      ...props,
      disabled: field?.disabled || props.disabled,
    }
  }),
  mapReadPretty((props) => <span>{props.value}</span>)
)

export const FormilyBadge = connect(
  (props: any) => {
    const { 
      children, 
      variant = 'default', 
      className,
      ...rest 
    } = props
    
    return (
      <Badge 
        variant={variant} 
        className={className}
        {...rest}
      >
        {children}
      </Badge>
    )
  },
  mapProps((props) => ({
    children: props.children || props.value || props.title || '',
    variant: props.variant || 'default',
    className: props.className,
    ...props
  }))
)

export const FormilyToggle = connect(
  (props: any) => {
    const { value, onChange, children, variant = 'default', size = 'default', disabled } = props
    return (
      <Toggle
        pressed={value}
        onPressedChange={onChange}
        variant={variant}
        size={size}
        disabled={disabled}
      >
        {children}
      </Toggle>
    )
  },
  mapProps((props, field) => {
    return {
      ...props,
      value: props.value || false,
      disabled: field?.disabled || props.disabled,
    }
  })
)

// Accordion 手风琴组件
export const FormilyAccordion = connect(
  (props: any) => {
    const { items = [], type = 'single', collapsible = true, ...rest } = props
    return (
      <Accordion type={type} collapsible={collapsible} {...rest}>
        {items.map((item: any, index: number) => (
          <AccordionItem key={item.value || index} value={item.value || String(index)}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    )
  },
  mapProps((props) => ({
    items: props.items || [],
    ...props
  }))
)

// Alert 警告组件
export const FormilyAlert = connect(
  (props: any) => {
    const { title, description, variant = 'default', icon, ...rest } = props
    return (
      <Alert variant={variant} {...rest}>
        {icon}
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </Alert>
    )
  },
  mapProps((props) => ({
    title: props.title || props.value,
    ...props
  }))
)

// Card 卡片组件
export const FormilyCard = connect(
  (props: any) => {
    const { title, description, content, footer, action, ...rest } = props
    return (
      <Card {...rest}>
        {(title || description || action) && (
          <CardHeader>
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
        )}
        {content && <CardContent>{content}</CardContent>}
        {footer && <CardFooter>{footer}</CardFooter>}
      </Card>
    )
  },
  mapProps((props) => ({
    title: props.title,
    description: props.description,
    content: props.content || props.value,
    ...props
  }))
)

// Separator 分隔符组件
export const FormilySeparator = connect(
  (props: any) => {
    const { orientation = 'horizontal', ...rest } = props
    return <Separator orientation={orientation} {...rest} />
  }
)

// Skeleton 骨架屏组件
export const FormilySkeleton = connect(
  (props: any) => {
    const { width, height, className, ...rest } = props
    return (
      <Skeleton 
        className={cn(className)} 
        style={{ width, height }}
        {...rest} 
      />
    )
  },
  mapProps((props) => ({
    width: props.width || '100%',
    height: props.height || '20px',
    className: props.className,
    ...props
  }))
)

// Spinner 加载组件
export const FormilySpinner = connect(
  (props: any) => {
    const { size = 'default', className, ...rest } = props
    return (
      <Spinner 
        className={cn(
          size === 'sm' && 'size-3',
          size === 'lg' && 'size-6',
          className
        )} 
        {...rest} 
      />
    )
  },
  mapProps((props) => ({
    size: props.size || 'default',
    className: props.className,
    ...props
  }))
)

// Avatar 头像组件
export const FormilyAvatar = connect(
  (props: any) => {
    const { src, fallback, alt, ...rest } = props
    return (
      <Avatar {...rest}>
        {src && <AvatarImage src={src} alt={alt} />}
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
    )
  },
  mapProps((props) => ({
    src: props.src || props.value,
    ...props
  }))
)

// Tabs 标签页组件
export const FormilyTabs = connect(
  (props: any) => {
    const { items = [], defaultValue, value, onChange, ...rest } = props
    return (
      <Tabs defaultValue={defaultValue} value={value} onValueChange={onChange} {...rest}>
        <TabsList>
          {items.map((item: any) => (
            <TabsTrigger key={item.value} value={item.value}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {items.map((item: any) => (
          <TabsContent key={item.value} value={item.value}>
            {typeof item.content === 'string' ? item.content : 
             React.isValidElement(item.content) ? item.content : 
             item.content ? String(item.content) : ''}
          </TabsContent>
        ))}
      </Tabs>
    )
  },
  mapProps((props, field) => {
    return {
      items: props.items || [],
      value: props.value,
      onChange: props.onChange,
      disabled: field?.disabled || props.disabled,
      ...props,
    }
  })
)

// Table 表格组件
export const FormilyTable = connect(
  (props: any) => {
    const { columns = [], dataSource = [], caption, ...rest } = props
    return (
      <Table {...rest}>
        {caption && <TableCaption>{caption}</TableCaption>}
        <TableHeader>
          <TableRow>
            {columns.map((col: any, index: number) => (
              <TableHead key={col.key || index}>{col.title}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {dataSource.map((row: any, rowIndex: number) => (
            <TableRow key={row.key || rowIndex}>
              {columns.map((col: any, colIndex: number) => (
                <TableCell key={col.key || colIndex}>
                  {row[col.dataIndex]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  },
  mapProps((props) => ({
    columns: props.columns || [],
    dataSource: props.dataSource || props.value || [],
    ...props
  }))
)

// ToggleGroup 切换组组件
export const FormilyToggleGroup = connect(
  (props: any) => {
    const { 
      options = [], 
      value, 
      onChange, 
      type = 'single',
      variant = 'default', 
      size = 'default',
      disabled 
    } = props
    
    return (
      <ToggleGroup 
        type={type}
        value={value} 
        onValueChange={onChange}
        variant={variant}
        size={size}
        disabled={disabled}
      >
        {options.map((option: any) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    )
  },
  mapProps((props, field) => {
    return {
      options: props.options || [],
      value: props.value,
      disabled: field?.disabled || props.disabled,
      ...props,
    }
  })
)

// Tooltip 工具提示组件
export const FormilyTooltip = connect(
  (props: any) => {
    const { content, children, ...rest } = props
    return (
      <Tooltip {...rest}>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent>
          {content}
        </TooltipContent>
      </Tooltip>
    )
  },
  mapProps((props) => ({
    content: props.content || props.value,
    ...props
  }))
)

// Breadcrumb 面包屑组件
export const FormilyBreadcrumb = connect(
  (props: any) => {
    const { items = [], ...rest } = props
    return (
      <Breadcrumb {...rest}>
        <BreadcrumbList>
          {items.map((item: any, index: number) => (
            <React.Fragment key={item.key || index}>
              <BreadcrumbItem>
                {item.href ? (
                  <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {index < items.length - 1 && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    )
  },
  mapProps((props) => ({
    items: props.items || [],
    ...props
  }))
)

// AlertDialog 警告对话框组件
export const FormilyAlertDialog = connect(
  (props: any) => {
    const { 
      open, 
      onOpenChange, 
      trigger, 
      title, 
      description, 
      confirmText = '确认', 
      cancelText = '取消',
      onConfirm,
      onCancel,
      ...rest 
    } = props
    
    return (
      <AlertDialog open={open} onOpenChange={onOpenChange} {...rest}>
        {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
        <AlertDialogContent>
          <AlertDialogHeader>
            {title && <AlertDialogTitle>{title}</AlertDialogTitle>}
            {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={onCancel}>{cancelText}</AlertDialogCancel>
            <AlertDialogAction onClick={onConfirm}>{confirmText}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  },
  mapProps((props) => ({
    title: props.title,
    description: props.description || props.value,
    ...props
  }))
)

// Command 命令面板组件
export const FormilyCommand = connect(
  (props: any) => {
    const { 
      placeholder = '输入命令...', 
      emptyText = '未找到结果',
      groups = [],
      onSelect,
      ...rest 
    } = props
    
    return (
      <Command {...rest}>
        <CommandInput placeholder={placeholder} />
        <CommandList>
          <CommandEmpty>{emptyText}</CommandEmpty>
          {groups.map((group: any, index: number) => (
            <CommandGroup key={group.key || index} heading={group.heading}>
              {group.items?.map((item: any, itemIndex: number) => (
                <CommandItem 
                  key={item.key || itemIndex}
                  value={item.value}
                  onSelect={() => onSelect?.(item)}
                >
                  {item.icon}
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    )
  },
  mapProps((props) => ({
    groups: props.groups || [],
    ...props
  }))
)

// Button 按钮组件
export const FormilyButton = connect(
  (props: any) => {
    const { 
      children, 
      variant, 
      size, 
      disabled = false,
      loading = false,
      type = 'button',
      className,
      style,
      onClick,
      ...rest 
    } = props
    
    // 🎯 使用 cn 和 buttonVariants 实现完美的样式控制
    const mergedClassName = cn(
      // 1. 先应用 buttonVariants 基础样式（只在设置时）
      buttonVariants({ 
        variant: variant || undefined,  // 不设置则为 undefined，避免 defaultVariants
        size: size || undefined
      }),
      // 2. 后应用自定义 className，确保覆盖优先级 🔥
      className
    )
    
    const Comp = 'button' // 使用原生 button 元素
    
    return (
      <Comp
        data-slot="button"
        className={mergedClassName}
        style={style}
        disabled={disabled || loading}
        type={type}
        onClick={onClick}
        {...rest}
      >
        {loading && (
          <span className="mr-2 inline-block animate-spin">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </span>
        )}
        {children}
      </Comp>
    )
  },
  mapProps((props, field) => {
    return {
      children: props.children || props.value || props.title || '按钮',
      variant: props.variant,
      size: props.size,
      disabled: field?.disabled || props.disabled || false,
      loading: props.loading || false,
      type: props.type || 'button',
      onClick: props.onClick,
      // 兼容性处理：自动将 class 转换为 className
      className: props.className || props.class,
      style: props.style,
      ...props,
    }
  })
)

// 基础 HTML 元素组件
export const FormilyDiv = connect(
  (props: any) => {
    const { children, className, style, ...rest } = props
    return (
      <div className={cn(className)} style={style} {...rest}>
        {children}
      </div>
    )
  },
  mapProps((props) => ({
    children: props.children,
    className: props.className,
    style: props.style,
    ...props
  }))
)

export const FormilySpan = connect(
  (props: any) => {
    const { children, className, style, ...rest } = props
    return (
      <span className={cn(className)} style={style} {...rest}>
        {children}
      </span>
    )
  },
  mapProps((props) => ({
    children: props.children || props.value || '',
    className: props.className,
    style: props.style,
    ...props
  }))
)

// HTML 标签组件
export const FormilyHeading = ({ children, level = 1, className, ...props }: any) => {
  const headingClass = cn('font-bold', {
    'text-4xl': level === 1,
    'text-3xl': level === 2,
    'text-2xl': level === 3,
    'text-xl': level === 4,
    'text-lg': level === 5,
    'text-base': level === 6,
  }, className)

  switch (level) {
    case 1:
      return <h1 className={headingClass} {...props}>{children}</h1>
    case 2:
      return <h2 className={headingClass} {...props}>{children}</h2>
    case 3:
      return <h3 className={headingClass} {...props}>{children}</h3>
    case 4:
      return <h4 className={headingClass} {...props}>{children}</h4>
    case 5:
      return <h5 className={headingClass} {...props}>{children}</h5>
    case 6:
      return <h6 className={headingClass} {...props}>{children}</h6>
    default:
      return <h1 className={headingClass} {...props}>{children}</h1>
  }
}

// 连接 Formily
export const FormilyH1 = connect(
  (props: any) => <FormilyHeading level={1} {...props} />,
  mapProps((props) => ({
    children: props.children || props.value || '',
    ...props
  }))
)

export const FormilyH2 = connect(
  (props: any) => <FormilyHeading level={2} {...props} />,
  mapProps((props) => ({
    children: props.children || props.value || '',
    ...props
  }))
)

export const FormilyH3 = connect(
  (props: any) => <FormilyHeading level={3} {...props} />,
  mapProps((props) => ({
    children: props.children || props.value || '',
    ...props
  }))
)

export const componentMap = {
  // 表单布局组件
  FormItem: FormilyFormItem,
  FormLayout: FormilyFormLayout,
  FormGrid: FormilyFormGrid,
  GridColumn: FormilyGridColumn,
  
  // 基础表单组件
  Input: FormilyInput,
  Textarea: FormilyTextarea,
  Select: FormilySelect,
  Checkbox: FormilyCheckbox,
  Radio: FormilyRadioGroup,
  RadioGroup: FormilyRadioGroup,
  Switch: FormilySwitch,
  DatePicker: FormilyDatePicker,
  InputNumber: FormilyInputNumber,
  Slider: FormilySlider,
  Toggle: FormilyToggle,
  ToggleGroup: FormilyToggleGroup,
  Button: FormilyButton,
  
  // 数据展示组件
  Progress: FormilyProgress,
  Badge: FormilyBadge,
  Avatar: FormilyAvatar,
  Table: FormilyTable,
  Card: FormilyCard,
  
  // 导航组件
  Tabs: FormilyTabs,
  Breadcrumb: FormilyBreadcrumb,
  
  // 反馈组件
  Alert: FormilyAlert,
  AlertDialog: FormilyAlertDialog,
  Spinner: FormilySpinner,
  Skeleton: FormilySkeleton,
  Tooltip: FormilyTooltip,
  
  // 布局组件
  Separator: FormilySeparator,
  Accordion: FormilyAccordion,
  
  // 其他组件
  Command: FormilyCommand,
  
  // HTML 标签组件
  h1: FormilyH1,
  h2: FormilyH2,
  h3: FormilyH3,
  div: FormilyDiv,
  span: FormilySpan,
  
  // 通用自定义组件
  // UniversalCustomComponent,
}