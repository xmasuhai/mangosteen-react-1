import { cn } from 'cn'
import type { SubmitEventHandler } from 'react'

interface Props {
  className?: string
  children: React.ReactNode
  onSubmit?: SubmitEventHandler<HTMLFormElement>
}

export const FormContainer: React.FC<Props> = ({ className, children, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className={cn('form-sc', className)}>
      {children}
    </form>
  )
}
