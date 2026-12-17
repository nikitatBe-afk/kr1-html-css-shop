import { Link, useParams } from 'react-router-dom'
import { Button } from '@mui/material'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import { categories } from '../catalog'
import { useProducts } from '../hooks/useProducts'
import { Buy, PhotoBox, Price, Rating } from '../components/Products'
import RequestState from '../components/RequestState'
import { NotFound } from './StorePages'

export default function Product({ shop }) {
  const { productId } = useParams()
  const request = useProducts(productId)
  if (request.loading || request.error) return <RequestState request={request} />
  const p = request.data
  if (!p) return <NotFound product />

  return (
    <>
      <Link to="/catalog" className="more back"><ArrowBackRounded /> В каталог</Link>
      <article className="detail">
        <PhotoBox product={p} shop={shop} detail />
        <div>
          <div className="meta">
            {categories[p.category] || p.category}
            <Rating product={p} />
            <span>{p.isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
          </div>
          <h1>{p.title}</h1>
          <p>{p.story || p.description}</p>
          {p.details && <p>{p.details}</p>}
          <Price product={p} />
          {p.isAvailable && <div className="actions">
            <Buy shop={shop} product={p} />
            <Button component={Link} to={'/order?product=' + p.id} variant="outlined">Оставить заявку</Button>
          </div>}
          {p.specs && <table>
            <caption>Характеристики</caption>
            <tbody>{Object.entries(p.specs).map(([key, value]) => (
              <tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>
            ))}</tbody>
          </table>}
        </div>
      </article>
    </>
  )
}
