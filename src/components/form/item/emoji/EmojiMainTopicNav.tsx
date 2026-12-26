import React, { useEffect } from 'react'
import { type EmojiMainTopic, emojiTopicList } from '@/lib/const/emojiTopicList.ts'
import { cn } from 'cn'
import { useEmojiStore } from '@/stores/useEmojiStore'

interface Props {
  className?: string
  onBlur?: () => void
  onFocus?: () => void
}

/**
 * @Description: 颜文字主题导航
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-11-11 18:08:14
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-26 13:56:21
 * @FilePath: src/components/form/item/emoji/EmojiMainTopicNav.tsx
 */
export const EmojiMainTopicNav: React.FC<Props> = ({ className, ...restProps }) => {
  const navList = emojiTopicList?.map((topicItem) => topicItem.mainTopic) ?? []
  const { mainTopic, setEmoji, reset } = useEmojiStore()

  const selectMainTopic = (mainTopic: EmojiMainTopic) => {
    reset()
    setEmoji({ mainTopic })
  }

  useEffect(() => {
    reset()
    setEmoji({ mainTopic })
  }, [mainTopic, setEmoji, reset])

  return (
    <nav className={cn('min-h-35px', className)}>
      <menu
        className={cn(
          'mx-1em scrollbar-hide flex shrink-0 grow-0 flex-nowrap overflow-auto py-0',
          '[&>li.selected]:(text-[var(--emoji-nav-text-selected)] font-bold)'
        )}>
        {navList.map((item, index) => (
          <li
            tabIndex={index}
            key={`${index}_${item}`}
            onClick={() => selectMainTopic(item)}
            {...restProps}
            className={cn(
              'p-.5em inline-block shrink-0',
              'truncate whitespace-nowrap text-[var(--emoji-nav-text)]',
              item === mainTopic ? 'selected' : ''
            )}>
            {item}
          </li>
        ))}
      </menu>
    </nav>
  )
}
