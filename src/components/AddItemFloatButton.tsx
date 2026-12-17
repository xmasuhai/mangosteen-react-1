import { SvgIcon } from '@/components/SvgIcon'
import { cn } from 'cn'
import { useNavigate } from 'react-router-dom'
import React from 'react'

export const AddItemFloatButton: React.FC = () => {
  const nav = useNavigate()
  const toCreateItems = async () => {
    await nav('/items/create')
  }
  return (
    <button
      type="button"
      onClick={toCreateItems}
      className={cn(
        'w-56px h-56px p-4px',
        'b-1 b-solid b-[contrast-color(var(--button-primary-color))] rounded-full bg-[var(--button-primary-color)]',
        'text-[var(--button-primary-text-color)]',
        'flex place-content-center place-items-center-safe text-center',
        'bottom-.5em right-.5em fixed'
      )}>
      <span className="hidden">Add</span>

      <SvgIcon name="add" className="size-[2em]" />
    </button>
  )
}
