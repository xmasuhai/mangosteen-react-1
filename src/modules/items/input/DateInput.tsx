import { DatePickerPopup } from '@/components/form/DatePickerPopup'
import { SvgIcon } from '@/components/SvgIcon'
import { usePopup } from '@/hooks/usePopup'
import { genDateStr } from '@/lib/helpers/genDateStr'
import { cn } from 'cn'
import React, { useEffect, useState } from 'react'

interface Props {
  className?: string
}

export const DateInput: React.FC<Props> = ({ className }) => {
  const [currentDate, setCurrentDate] = useState<string>(genDateStr())
  const [hasConfirmed, setConfirmed] = useState(false)

  const onConfirm = (value: string) => {
    setCurrentDate(value)
    setConfirmed(true)
  }
  const onCancel = () => {
    setConfirmed(true)
  }

  const { portalPopup, togglePopup, hidePopup } = usePopup({
    children: (
      <DatePickerPopup value={new Date(currentDate)} onConfirm={onConfirm} onCancel={onCancel} />
    ),
    position: 'bottom',
  })

  const switchPopup = () => {
    setConfirmed(false)
    togglePopup()
  }

  useEffect(() => {
    if (!hasConfirmed) {
      return
    }
    hidePopup()
  }, [hasConfirmed, hidePopup])

  return (
    <>
      {portalPopup}
      <span
        onClick={switchPopup}
        className={cn('pr-1em flex items-center justify-start gap-x-[.5em]', className)}>
        <SvgIcon name="salary-calendar" className="pl-.5em mx-1 size-[2.5em] shrink-0 grow-0" />
        <time
          dateTime={currentDate}
          className={cn(
            'shrink-1 grow-1 font-mono text-[14px]',
            'animation-rainbow color-[var(--vp-c-brand-next)]'
          )}>
          {currentDate}
        </time>
      </span>
    </>
  )
}
