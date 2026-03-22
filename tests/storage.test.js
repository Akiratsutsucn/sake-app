import { describe, it, expect, beforeEach } from 'vitest'
import { getCustomDrinks, saveCustomDrink, deleteCustomDrink } from '../src/utils/storage.js'

beforeEach(() => {
  localStorage.clear()
})

describe('custom drinks storage', () => {
  it('returns empty array when no custom drinks', () => {
    expect(getCustomDrinks()).toEqual([])
  })

  it('saves and retrieves a custom drink', () => {
    const drink = { id: 'custom-1', name: '精酿IPA', abv: 6.5, volume: 330, unit: '瓶' }
    saveCustomDrink(drink)
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].name).toBe('精酿IPA')
  })

  it('updates existing custom drink', () => {
    const drink = { id: 'custom-1', name: '精酿IPA', abv: 6.5, volume: 330, unit: '瓶' }
    saveCustomDrink(drink)
    saveCustomDrink({ ...drink, abv: 7.0 })
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].abv).toBe(7.0)
  })

  it('deletes a custom drink', () => {
    saveCustomDrink({ id: 'custom-1', name: 'A', abv: 5, volume: 500, unit: '瓶' })
    saveCustomDrink({ id: 'custom-2', name: 'B', abv: 10, volume: 300, unit: '瓶' })
    deleteCustomDrink('custom-1')
    const drinks = getCustomDrinks()
    expect(drinks).toHaveLength(1)
    expect(drinks[0].id).toBe('custom-2')
  })
})
