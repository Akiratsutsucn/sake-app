const STORAGE_KEY = 'sake-app-custom-drinks'

export function getCustomDrinks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveCustomDrink(drink) {
  const drinks = getCustomDrinks()
  const index = drinks.findIndex(d => d.id === drink.id)
  if (index >= 0) {
    drinks[index] = drink
  } else {
    drinks.push(drink)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drinks))
}

export function deleteCustomDrink(id) {
  const drinks = getCustomDrinks().filter(d => d.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drinks))
}
