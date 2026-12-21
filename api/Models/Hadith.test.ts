import { describe, expect, it } from 'bun:test'
import Hadith from './Hadith'

describe('HadithModel', () => {
  it('formats book names safely even with leading, trailing, or consecutive hyphens', () => {
    expect(Hadith.beautyName('abu-daud')).toBe('Abu Daud')
    expect(Hadith.beautyName('abu--daud')).toBe('Abu Daud')
    expect(Hadith.beautyName('-bukhari-')).toBe('Bukhari')
    expect(Hadith.beautyName('')).toBe('')
  })

  it('does not push undefined entries when range exceeds book bounds', () => {
    const sample = [
      { number: 1, arab: 'a', id: '1' },
      { number: 2, arab: 'b', id: '2' },
    ]
    expect(Hadith.getByNumberRange(sample, 1, 5)).toEqual(sample)
    expect(Hadith.getByNumberRange(sample, 5, 1)).toEqual([...sample].reverse())
  })
})
