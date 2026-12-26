import { safeEmojiList } from '@/lib/const/safeEmojiList.ts'
import { normalizeEmoji } from '@/lib/helpers/emoji/getMainTopicByEmoji.ts'

// 模块加载时建立一次索引, 之后按 emoji 直接命中, 无需再按主题筛选
const emojiUnicodeMap: ReadonlyMap<string, string> = new Map(
  safeEmojiList.flatMap((item) =>
    item.emoji_list.map(({ emoji, unicode }) => [normalizeEmoji(emoji), unicode] as const)
  )
)

// 根据 emoji 查找对应的 unicode, 找不到时返回空字符串
export const getUnicodeByEmoji = (emoji: string): string =>
  emojiUnicodeMap.get(normalizeEmoji(emoji)) ?? ''
