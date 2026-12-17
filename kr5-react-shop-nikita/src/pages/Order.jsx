import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert, Button, Checkbox, FormControlLabel, FormHelperText, MenuItem, TextField } from '@mui/material'
import { useSavedState } from '../hooks/useSavedState'
import { useProducts } from '../hooks/useProducts'
import RequestState from '../components/RequestState'
import { emptyDraft, restoreDraft, topics, validateOrder } from '../order'
import { cartTotal } from '../cart'
import { rubles } from '../catalog'

function OrderForm({ items, onSuccess, draft, setDraft }) {
  const [attempted, setAttempted] = useState(false)
  const values = { ...draft, topic: draft.topic || (items.length ? 'product' : '') }
  const errors = attempted ? validateOrder(values) : {}

  function change(event) {
    const { name, type, value, checked } = event.target
    setDraft(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function field(name) {
    return {
      id: 'order-' + name, name, value: values[name], onChange: change,
      error: Boolean(errors[name]), helperText: errors[name],
    }
  }

  function reset() {
    setDraft(emptyDraft)
    setAttempted(false)
  }

  function submit(event) {
    event.preventDefault()
    const first = Object.keys(validateOrder(values))[0]
    if (first) {
      setAttempted(true)
      document.getElementById('order-' + first)?.focus()
      return
    }
    reset()
    onSuccess(values.topic)
  }

  return (
    <form className="panel order" noValidate onSubmit={submit}>
      {!!items.length && <div className="order-items">
        {items.map(p => <div key={p.id}>{p.title} × {p.count}</div>)}
        <b>Итого {rubles(cartTotal(items))}</b>
      </div>}
      <p>Черновик сохраняется в этом браузере. Заявка учебная, данные на сервер не отправляются.</p>
      <div className="fields">
        <TextField label="Имя" required autoComplete="given-name" {...field('name')} />
        <TextField label="E-mail" type="email" required autoComplete="email" {...field('email')} />
        <TextField label="Телефон" type="tel" placeholder="+7 (900) 000-00-00" required autoComplete="tel" {...field('phone')} />
        <TextField label="Дата связи" type="date" slotProps={{ inputLabel: { shrink: true } }} {...field('date')} />
      </div>
      <TextField label="Тема заявки" select required {...field('topic')}>
        {Object.entries(topics).map(([id, title]) => <MenuItem key={id} value={id}>{title}</MenuItem>)}
      </TextField>
      <TextField label="Комментарий" multiline minRows={2} {...field('comment')} />
      <div>
        <FormControlLabel label="Я согласен на обработку данных"
          control={<Checkbox name="agreement" id="order-agreement" checked={values.agreement} onChange={change}
            slotProps={{ input: { 'aria-invalid': !!errors.agreement, 'aria-describedby': errors.agreement && 'consent-error' } }} />} />
        {errors.agreement && <FormHelperText id="consent-error" error>{errors.agreement}</FormHelperText>}
      </div>
      <div className="actions">
        <Button type="submit" variant="contained">Отправить заявку</Button>
        <Button type="button" onClick={reset}>Очистить черновик</Button>
      </div>
    </form>
  )
}

export default function Order({ cart, clearCart }) {
  const [draft, setDraft] = useSavedState('stones.draft', emptyDraft, restoreDraft)
  const [params] = useSearchParams()
  const fromCart = params.get('cart') === '1'
  const id = params.get('product')
  const [done, setDone] = useState(false)
  const request = useProducts(done ? null : fromCart ? undefined : id)
  if (request.loading || request.error) return <RequestState request={request} />
  const items = fromCart ? (request.data || []).filter(p => cart[p.id]).map(p => ({ ...p, count: cart[p.id] }))
    : request.data ? [{ ...request.data, count: 1 }] : []
  const invalid = (fromCart && (!items.length || items.length !== Object.keys(cart).length))
    || (id !== null && !items.length) || items.some(p => !p.isAvailable)

  function finish(topic) {
    if (fromCart && topic === 'product') clearCart()
    setDone(true)
    window.scrollTo(0, 0)
  }

  return (
    <section className="narrow">
      <h1>Оформление заявки</h1>
      {done ? <>
        <Alert severity="success">Заявка прошла проверку. Черновик очищен. Отправка на сервер не выполнялась.</Alert>
        <Button component={Link} to="/catalog">Вернуться в каталог</Button>
      </> : invalid ? <Alert severity="warning">Выберите доступный товар в <Link to="/catalog">каталоге</Link>.</Alert>
        : <OrderForm draft={draft} setDraft={setDraft} items={items} onSuccess={finish} />}
    </section>
  )
}
