import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@mui/material'
import { filterProducts } from '../catalog'
import { useProducts } from '../hooks/useProducts'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/Products'
import RequestState from '../components/RequestState'

export default function Catalog({ shop, favorites = false }) {
  const [params, setParams] = useSearchParams()
  const request = useProducts()
  const filters = Object.fromEntries(params)
  function change(name, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' && ['category', 'sort'].includes(name)) next.delete(name)
    else next.set(name, value)
    setParams(next, { replace: true })
  }

  if (request.loading || request.error) return <RequestState request={request} />
  const items = favorites
    ? request.data.filter(p => shop.likes.includes(p.id))
    : filterProducts(request.data, filters)
  return (
    <>
      <h1>{favorites ? 'Избранное' : 'Каталог камней'}</h1>
      {!favorites && <CatalogControls filters={filters} change={change}
        reset={() => setParams({}, { replace: true })} count={items.length} />}
      {items.length ? <ProductList products={items} shop={shop} /> :
        <section className="empty">
          <h2>{favorites ? 'В избранном пока пусто' : 'Таких камней не нашлось'}</h2>
          {favorites ? <Button component={Link} to="/catalog" variant="contained">В каталог</Button>
            : <Button onClick={() => setParams({})}>Сбросить фильтры</Button>}
        </section>}
    </>
  )
}
