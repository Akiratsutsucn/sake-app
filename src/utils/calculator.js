export function calcAlcoholMl(volumeMl, abvPercent, quantity) {
  return volumeMl * (abvPercent / 100) * quantity
}

export function convertDrinks(inputDrink, inputQty, outputDrink, weightFactor) {
  const inputAlcohol = calcAlcoholMl(inputDrink.volume, inputDrink.abv, inputQty)
  const outputPerUnit = calcAlcoholMl(outputDrink.volume, outputDrink.abv, 1)
  if (outputPerUnit === 0) return 0
  const raw = (inputAlcohol / outputPerUnit) * weightFactor
  return Math.round(raw * 10) / 10
}

export function getWeightFactor(weightKg) {
  if (weightKg < 60) return 0.8
  if (weightKg < 80) return 1.0
  if (weightKg < 100) return 1.2
  return 1.35
}

export function getBloatingWarning(drink, quantity) {
  if (drink.category !== 'beer' || quantity <= 2) return null
  const totalMl = Math.round(drink.volume * quantity)
  return `${quantity}瓶${drink.name}=${totalMl}ml液体，胃部压力较大`
}
