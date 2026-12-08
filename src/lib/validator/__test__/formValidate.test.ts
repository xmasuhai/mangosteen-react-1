import { describe, expect, it } from 'vitest'
import type { JSONValue } from '@/global'
import { formValidate } from '@/lib/validator/formValidate.ts'
import type { FormRule, FormValidatingData } from '@/lib/validator/formValidateTypes.ts'

interface TestForm extends FormValidatingData {
  value: JSONValue
  other: JSONValue
}

const message = 'Invalid value'

const validate = (formData: Partial<TestForm>, rule: FormRule<TestForm>) =>
  formValidate(formData, [rule])

describe('formValidate', () => {
  describe('required', () => {
    it('reports missing and empty values even when required is false', () => {
      const rule: FormRule<TestForm> = {
        key: 'value',
        type: 'required',
        required: false,
        message,
      }

      expect(validate({}, rule)).toEqual({ value: [message] })
      expect(validate({ value: '' }, rule)).toEqual({ value: [message] })
    })

    it('accepts non-empty strings, zero, and false', () => {
      const rule: FormRule<TestForm> = {
        key: 'value',
        type: 'required',
        required: true,
        message,
      }

      expect(validate({ value: 'present' }, rule)).toEqual({})
      expect(validate({ value: 0 }, rule)).toEqual({})
      expect(validate({ value: false }, rule)).toEqual({})
    })
  })

  describe('pattern', () => {
    const rule: FormRule<TestForm> = {
      key: 'value',
      type: 'pattern',
      regexp: /^\d+$/,
      message,
    }

    it('accepts matching values and reports non-matching values', () => {
      expect(validate({ value: '123' }, rule)).toEqual({})
      expect(validate({ value: 'abc' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 0 }, rule)).toEqual({})
      expect(validate({ value: false }, rule)).toEqual({ value: [message] })
    })

    it('skips missing and empty values', () => {
      expect(validate({}, rule)).toEqual({})
      expect(validate({ value: '' }, rule)).toEqual({})
    })
  })

  describe('notEqual', () => {
    const rule: FormRule<TestForm> = {
      key: 'value',
      type: 'notEqual',
      value: 'same',
      message,
    }

    it('reports non-empty values that differ and accepts equal values', () => {
      expect(validate({ value: 'different' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 'same' }, rule)).toEqual({})
      expect(validate({ value: 0 }, { ...rule, value: 0 })).toEqual({})
      expect(validate({ value: false }, { ...rule, value: 0 })).toEqual({ value: [message] })
    })

    it('skips missing and empty values', () => {
      expect(validate({}, rule)).toEqual({})
      expect(validate({ value: '' }, rule)).toEqual({})
    })
  })

  describe('length', () => {
    it('accepts values on both boundaries and reports values outside them', () => {
      const rule: FormRule<TestForm> = {
        key: 'value',
        type: 'length',
        min: 2,
        max: 4,
        message,
      }

      expect(validate({ value: 'ab' }, rule)).toEqual({})
      expect(validate({ value: 'abcd' }, rule)).toEqual({})
      expect(validate({ value: 'a' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 'abcde' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 0 }, rule)).toEqual({ value: [message] })
      expect(validate({ value: false }, rule)).toEqual({ value: [message] })
    })

    it('skips missing and empty values', () => {
      const rule: FormRule<TestForm> = { key: 'value', type: 'length', min: 2, message }

      expect(validate({}, rule)).toEqual({})
      expect(validate({ value: '' }, rule)).toEqual({})
    })

    it('preserves duplicate messages when both bounds fail', () => {
      const rule: FormRule<TestForm> = {
        key: 'value',
        type: 'length',
        min: 5,
        max: 2,
        message,
      }

      expect(validate({ value: 'abc' }, rule)).toEqual({ value: [message, message] })
    })
  })

  describe('chinese', () => {
    const rule: FormRule<TestForm> = { key: 'value', type: 'chinese', message }

    it('accepts Chinese characters and reports other non-empty values', () => {
      expect(validate({ value: '中文' }, rule)).toEqual({})
      expect(validate({ value: 'english' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 0 }, rule)).toEqual({ value: [message] })
      expect(validate({ value: false }, rule)).toEqual({ value: [message] })
    })

    it('skips missing and empty values', () => {
      expect(validate({}, rule)).toEqual({})
      expect(validate({ value: '' }, rule)).toEqual({})
    })
  })

  describe('equalField', () => {
    const rule: FormRule<TestForm> = {
      key: 'value',
      type: 'equalField',
      field: 'other',
      message,
    }

    it('accepts strictly equal fields and reports different fields', () => {
      expect(validate({ value: 'same', other: 'same' }, rule)).toEqual({})
      expect(validate({ value: 'same', other: 'different' }, rule)).toEqual({ value: [message] })
      expect(validate({ value: 0, other: false }, rule)).toEqual({ value: [message] })
    })

    it('skips missing and empty values', () => {
      expect(validate({}, rule)).toEqual({})
      expect(validate({ value: '' }, rule)).toEqual({})
    })

    it('compares against a missing field using strict equality', () => {
      expect(validate({ value: 'present' }, rule)).toEqual({ value: [message] })
    })
  })

  it('accumulates same-field messages in rule order and returns an empty object when all pass', () => {
    const rules: FormRule<TestForm>[] = [
      { key: 'value', type: 'required', required: true, message: 'required' },
      { key: 'value', type: 'length', min: 4, message: 'length' },
      { key: 'value', type: 'pattern', regexp: /^z+$/, message: 'pattern' },
      { key: 'value', type: 'notEqual', value: 'different', message: 'notEqual' },
    ]

    expect(formValidate({ value: 'abc' }, rules)).toEqual({
      value: ['length', 'pattern', 'notEqual'],
    })
    expect(
      formValidate({ value: 'same' }, [
        { key: 'value', type: 'required', required: true, message: 'required' },
        { key: 'value', type: 'pattern', regexp: /^same$/, message: 'pattern' },
        { key: 'value', type: 'length', min: 4, max: 4, message: 'length' },
      ])
    ).toEqual({})
  })

  it('ignores runtime rule types that are not own validator keys', () => {
    const unsupportedRule = {
      key: 'value',
      type: 'toString',
      message,
    } as unknown as FormRule<TestForm>

    expect(validate({ value: 'present' }, unsupportedRule)).toEqual({})
  })
})
