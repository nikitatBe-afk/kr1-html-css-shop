import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { filterProducts, finalPrice } from '../src/catalog.js'
import { restoreCart, changeCount, cartTotal } from '../src/cart.js'
import { emptyDraft, restoreDraft, validateOrder } from '../src/order.js'

const products = JSON.parse(readFileSync(new URL('../public/products.json', import.meta.url)))
const product = id => products.find(p => p.id === id)

test('Каталог содержит 11 разных позиций и все размеры фотографий', () => {
  assert.equal(products.length, 11)
  assert.equal(new Set(products.map(p => p.id)).size, products.length)
  for (const p of products) {
    for (const size of [480, 640, 960]) {
      assert.ok(existsSync(new URL('../public/' + p.image.replace('640', size), import.meta.url)))
    }
  }
})

test('Поиск и фильтры работают вместе, цена учитывает скидку', () => {
  const found = filterProducts(products, { q: ' НаПоЛеОн ', category: 'rocks', stock: '1', max: 1350 })
  assert.deepEqual(found.map(p => p.id), [2])
  assert.equal(finalPrice(found[0]), 1350)
  assert.equal(filterProducts(products, { min: 1600, max: 1200 }).length, 0)
  assert.equal(filterProducts(products, { q: 'темные' })[0].id, 6)
})

test('Сортировка сохраняет исходный порядок массива данных', () => {
  const initial = products.slice()
  assert.equal(filterProducts(products, { sort: 'asc' })[0].id, 4)
  assert.equal(filterProducts(products, { sort: 'desc' })[0].id, 5)
  assert.equal(filterProducts(products, { sort: 'name' })[0].id, 11)
  assert.deepEqual(initial, products)
})

test('Восстановление, изменение количества, удаление и итог со скидкой', () => {
  const cart = restoreCart({ 1: 0, 2: 1, 3: -1, 4: '2', abc: 9 })
  assert.deepEqual(cart, { 2: 1 })
  assert.deepEqual(changeCount(cart, 2, 1), { 2: 2 })
  assert.deepEqual(changeCount(cart, 2, -1), {})
  assert.equal(cartTotal([{ ...product(2), count: 2 }, { ...product(3), count: 1 }]), 4400)
})

test('Проверка полей заявки и восстановление черновика', () => {
  assert.equal(Object.keys(validateOrder(emptyDraft)).length, 5)
  const draft = restoreDraft({ name: 'Иван', email: 'i@example.org', phone: '+7 (999) 123-45-67',
    topic: 'product', agreement: true, comment: 123 })
  assert.equal(draft.comment, '')
  assert.deepEqual(validateOrder(draft), {})
  assert.ok(validateOrder({ ...draft, phone: 'не телефон' }).phone)
  assert.equal(restoreDraft({ topic: 'unknown' }).topic, '')
})
