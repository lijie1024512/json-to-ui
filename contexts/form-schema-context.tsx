'use client'

import { createContext, useContext, useState, ReactNode, useCallback ,useEffect} from 'react'

interface FormSchemaContextType {
  schema: any
  setSchema: (schema: any) => void
  updateSchema: (updater: (prev: any) => any) => void
}

const FormSchemaContext = createContext<FormSchemaContextType | undefined>(undefined)

export function FormSchemaProvider({
  children,
  initialSchema
}: {
  children: ReactNode
  initialSchema?: any
}) {
  const [schema, setSchemaState] = useState(initialSchema || {
    type: 'object',
    properties: {}
  })
  // useEffect(() => {
  //   setSchemaState(initialSchema)
  // }, [initialSchema])

  // const setSchema = useCallback((newSchema: any) => {
  //   console.log('Context setSchema 被调用:', newSchema)
  //   // 强制创建新对象，确保 React 检测到变化
  //   setSchemaState(JSON.parse(JSON.stringify(newSchema)))
  // }, [])

  // const updateSchema = useCallback((updater: (prev: any) => any) => {
  //   setSchemaState((prev) => {
  //     const newSchema = updater(prev)
  //     console.log('Context updateSchema 被调用:', newSchema)
  //     // 强制创建新对象，确保 React 检测到变化
  //     return JSON.parse(JSON.stringify(newSchema))
  //   })
  // }, [])

  const setSchema = (newSchema: any)=>{
    setSchemaState(JSON.parse(JSON.stringify(newSchema)))
  }

  const updateSchema = (updater: (prev: any) => any)=>{
    setSchemaState((prev) => {
      const newSchema = updater(prev)
      return JSON.parse(JSON.stringify(newSchema))
    })
  }


  return (
    <FormSchemaContext.Provider value={{ schema, setSchema, updateSchema }}>
      {children}
    </FormSchemaContext.Provider>
  )
}

export function useFormSchema() {
  const context = useContext(FormSchemaContext)
  if (!context) {
    throw new Error('useFormSchema must be used within FormSchemaProvider')
  }
  return context
}