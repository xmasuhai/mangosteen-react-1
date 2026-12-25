import { emojiTopicList, type EmojiMainTopic } from '@/lib/const/emojiTopicList'
import { safeEmojiList } from '@/lib/const/safeEmojiList'

// 忽略变体选择符 U+FE0F, 使 "☺" 与 "☺️" 视为同一个 emoji
const normalizeEmoji = (emoji: string): string => emoji.trim().replaceAll('\u{FE0F}', '')

export const getMainTopicByEmoji = (emoji: string): EmojiMainTopic | '' => {
  const target = normalizeEmoji(emoji)
  const topic = safeEmojiList.find((item) =>
    item.emoji_list.some((emojiItem) => normalizeEmoji(emojiItem.unicode) === target)
  )?.topic

  if (!topic) {
    return ''
    // throw new Error('emoji not found by getMainTopicByEmoji')
  }

  const mainTopic = emojiTopicList.find((item) =>
    (item.topics as readonly string[]).includes(topic)
  )?.mainTopic

  if (!mainTopic) {
    throw new Error('mainTopic not found by getMainTopicByEmoji')
  }

  return mainTopic
}
