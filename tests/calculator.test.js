import { describe, it, expect } from 'vitest'
import {
  calcAlcoholMl,
  convertDrinks,
  getWeightFactor,
  getBloatingWarning,
} from '../src/utils/calculator.js'

describe('calcAlcoholMl', () => {
  it('calculates pure alcohol in ml', () => {
    expect(calcAlcoholMl(500, 4, 3)).toBeCloseTo(60)
  })
  it('handles baijiu degrees as percentage', () => {
    expect(calcAlcoholMl(500, 52, 1)).toBeCloseTo(260)
  })
})

describe('convertDrinks', () => {
  it('converts beer to baijiu', () => {
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 52 },
      1.0
    )
    expect(result).toBe(0.2)
  })
  it('applies weight factor', () => {
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 52 },
      1.2
    )
    expect(result).toBe(0.3)
  })
  it('returns 0 when output abv is 0', () => {
    const result = convertDrinks(
      { volume: 500, abv: 4 }, 3,
      { volume: 500, abv: 0 },
      1.0
    )
    expect(result).toBe(0)
  })
})

describe('getWeightFactor', () => {
  it('returns 0.8 for <60kg', () => { expect(getWeightFactor(50)).toBe(0.8) })
  it('returns 1.0 for 60-80kg', () => { expect(getWeightFactor(70)).toBe(1.0) })
  it('returns 1.2 for 80-100kg', () => { expect(getWeightFactor(90)).toBe(1.2) })
  it('returns 1.35 for >100kg', () => { expect(getWeightFactor(110)).toBe(1.35) })
  it('returns 1.0 for boundary 60kg', () => { expect(getWeightFactor(60)).toBe(1.0) })
  it('returns 1.2 for boundary 80kg', () => { expect(getWeightFactor(80)).toBe(1.2) })
  it('returns 1.35 for boundary 100kg', () => { expect(getWeightFactor(100)).toBe(1.35) })
})

describe('getBloatingWarning', () => {
  it('returns warning for beer > 2 bottles', () => {
    const drink = { name: '青岛啤酒', category: 'beer', volume: 500 }
    const warning = getBloatingWarning(drink, 3)
    expect(warning).toContain('1500ml')
  })
  it('returns null for beer <= 2 bottles', () => {
    const drink = { name: '啤酒', category: 'beer', volume: 500 }
    expect(getBloatingWarning(drink, 2)).toBeNull()
  })
  it('returns null for non-beer', () => {
    const drink = { name: '白酒', category: 'baijiu', volume: 500 }
    expect(getBloatingWarning(drink, 5)).toBeNull()
  })
})
