import { Link } from 'react-router-dom'
import { Button } from '@mui/material'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import { useProducts } from '../hooks/useProducts'
import RequestState from '../components/RequestState'
import ProductList from '../components/Products'

export function Home({ shop }) {
  const request = useProducts()
  const featured = request.data?.filter(p => [1, 2, 3, 11].includes(p.id))
  return (
    <>
      <section className="hero">
        <h1>Камни<br />с характером</h1>
        <p>Декоративные камни для дома, рабочего стола и душевных разговоров.</p>
        <div className="actions">
          <Button variant="contained" component={Link} to="/catalog" endIcon={<ArrowForwardRounded />}>
            В каталог
          </Button>
          <Button className="hero-order" component={Link} to="/order">Оставить заявку</Button>
        </div>
      </section>
      <section id="popular">
        <div className="section-title">
          <h2>Популярные товары</h2>
          <Link className="more" to="/catalog">Весь каталог <ArrowForwardRounded /></Link>
        </div>
        {request.loading || request.error ? <RequestState request={request} />
          : <ProductList products={featured.length ? featured : request.data.slice(0, 4)} shop={shop} />}
      </section>
    </>
  )
}

export function Contacts() {
  return (
    <section className="narrow">
      <h1>Контакты</h1>
      <div className="panel contacts">
        <dl>
          <dt>Телефон</dt><dd><a href="tel:+79000000000">+7 (900) 000-00-00</a></dd>
          <dt>Электронная почта</dt><dd><a href="mailto:info@example.com">info@example.com</a></dd>
          <dt>Адрес</dt><dd>г. Москва, учебный проект</dd>
        </dl>
        <Button component={Link} to="/order" variant="contained">Оставить заявку</Button>
      </div>
    </section>
  )
}

export function NotFound({ product = false }) {
  return (
    <section className="empty">
      <h1>{product ? 'Товар не найден' : '404. Страница не найдена'}</h1>
      <Button component={Link} to={product ? '/catalog' : '/'} variant="contained">
        {product ? 'В каталог' : 'На главную'}
      </Button>
    </section>
  )
}
