export const categories = { stones: 'Камни', rocks: 'Скалы', sets: 'Наборы' }

export const finalPrice = ({ price, discountPercent }) =>
  Math.round(price * (100 - discountPercent)) / 100

const format = new Intl.NumberFormat('ru-RU', { minimumIntegerDigits: 1, useGrouping: 'always' })
export const rubles = value => format.format(value) + ' ₽'

export function filterProducts(products, { q = '', category, stock, sort, min, max }) {
  const pattern = q.trim().toLowerCase().replace(/ё/g, 'е')
  const result = products.filter(p =>
    p.title.toLowerCase().replace(/ё/g, 'е').includes(pattern)
    && (!category || p.category === category)
    && (!stock || p.isAvailable)
    && (!min || finalPrice(p) >= Number(min))
    && (!max || finalPrice(p) <= Number(max))
  )
  if (sort === 'asc') result.sort((a, b) => finalPrice(a) - finalPrice(b))
  if (sort === 'desc') result.sort((a, b) => finalPrice(b) - finalPrice(a))
  if (sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  return result
}
