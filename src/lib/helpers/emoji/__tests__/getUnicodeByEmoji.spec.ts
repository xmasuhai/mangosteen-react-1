import { describe, expect, it } from 'vitest'
import { safeEmojiList } from '@/lib/const/safeEmojiList.ts'
import { getUnicodeByEmoji } from '@/lib/helpers/emoji/getUnicodeByEmoji.ts'

describe('getUnicodeByEmoji', () => {
  it('finds the unicode of every emoji in the list', () => {
    const mismatched = safeEmojiList
      .flatMap((item) => item.emoji_list)
      .filter(({ emoji, unicode }) => getUnicodeByEmoji(emoji) !== unicode)

    expect(mismatched).toEqual([])
  })

  it('ignores the variation selector U+FE0F', () => {
    expect(getUnicodeByEmoji('\u{263A}\u{FE0F}')).toBe('\u{263A}')
    expect(getUnicodeByEmoji('\u{1F636}\u{200D}\u{1F32B}')).toBe(
      '\u{1F636}\u{200D}\u{1F32B}\u{FE0F}'
    )
  })

  it('returns an empty string when the emoji is not in the list', () => {
    expect(getUnicodeByEmoji('')).toBe('')
    expect(getUnicodeByEmoji('abc')).toBe('')
  })
})
