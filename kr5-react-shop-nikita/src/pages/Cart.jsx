import { Link } from 'react-router-dom'
import { Alert, Button, IconButton } from '@mui/material'
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded'
import { Buy, ProductPhoto } from '../components/Products'
import RequestState from '../components/RequestState'
import { useProducts } from '../hooks/useProducts'
import { finalPrice, rubles } from '../catalog'
import { cartTotal } from '../cart'

export default function Cart({ shop }) {
  const ids = Object.keys(shop.cart)
  const request = useProducts(ids.length ? undefined : null)
  if (request.loading || request.error) return <RequestState request={request} />
  const items = ids.map(id => ({
    id: Number(id), title: 'Товар удалён', ...request.data.find(p => p.id === Number(id)), count: shop.cart[id],
  }))
  const available = items.filter(p => p.isAvailable)
  return (
    <>
      <h1>Корзина</h1>
      {!items.length ? (
        <section className="empty">
          <h2>В корзине пока пусто</h2>
          <Button component={Link} to="/catalog" variant="contained">В каталог</Button>
        </section>
      ) : (
        <div className="basket">
          <ul>
            {items.map(p => (
              <li key={p.id}>
                {p.image && <ProductPhoto product={p} />}
                <div className="item-title">
                  <Link to={'/catalog/' + p.id}>{p.title}</Link>
                  <p>{p.isAvailable ? rubles(finalPrice(p)) + ' за шт.' : 'Нет в наличии'}</p>
                </div>
                {p.isAvailable && <Buy product={p} shop={shop} />}
                <strong>{p.isAvailable && rubles(finalPrice(p) * p.count)}</strong>
                <IconButton aria-label={'Удалить ' + p.title} onClick={() => shop.change(p.id, -p.count)}>
                  <DeleteOutlineRounded />
                </IconButton>
              </li>
            ))}
          </ul>
          <aside className="panel summary">
            <h2>Итого <span>{rubles(cartTotal(available))}</span></h2>
            {items.length !== available.length && <Alert severity="warning">Удалите недоступные товары для оформления заявки.</Alert>}
            <Button variant="contained" component={Link} to="/order?cart=1"
              disabled={items.length !== available.length}>Оформить заявку</Button>
          </aside>
        </div>
      )}
    </>
  )
}
