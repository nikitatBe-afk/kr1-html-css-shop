import { Link } from 'react-router-dom'
import { Button, IconButton } from '@mui/material'
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded'
import FavoriteRounded from '@mui/icons-material/FavoriteRounded'
import StarRounded from '@mui/icons-material/StarRounded'
import Add from '@mui/icons-material/Add'
import Remove from '@mui/icons-material/Remove'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import { finalPrice, rubles } from '../catalog'

export function ProductPhoto({ product, detail = false }) {
  const { image, title } = product
  const local = /^images\/product\d+-640\.jpg$/.test(image)
  const src = local ? import.meta.env.BASE_URL + image : image
  const versions = local ? [480, 640, 960].map(width =>
    src.replace('640.jpg', width + '.jpg') + ' ' + width + 'w'
  ).join(', ') : undefined
  return <img src={src} srcSet={versions} alt={title} loading={detail ? 'eager' : 'lazy'}
    sizes={detail ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 600px) 95vw, (max-width: 950px) 50vw, 25vw'} />
}

export function PhotoBox({ product, shop, detail }) {
  const liked = shop.likes.includes(product.id)
  const photo = <ProductPhoto product={product} detail={detail} />
  return (
    <div className="photo">
      {detail ? photo : <Link to={'/catalog/' + product.id}>{photo}</Link>}
      {!product.isAvailable ? <span className="tag sold">Нет в наличии</span>
        : product.isNew ? <span className="tag new">Новинка</span>
        : product.discountPercent > 0 ? <span className="tag">−{product.discountPercent}%</span>
        : product.id === 1 && <span className="tag hit">Хит</span>}
      <IconButton className="like" onClick={() => shop.toggle(product.id)} aria-pressed={liked}
        aria-label={(liked ? 'Убрать из избранного ' : 'В избранное ') + product.title}>
        {liked ? <FavoriteRounded color="primary" /> : <FavoriteBorderRounded />}
      </IconButton>
    </div>
  )
}

export function Price({ product }) {
  return <span className="price">{rubles(finalPrice(product))}
    {product.discountPercent > 0 && <del>{rubles(product.price)}</del>}
  </span>
}

export function Rating({ product }) {
  return <span className="rating" aria-label={'Рейтинг ' + product.rating}>
    <StarRounded />{product.rating.toFixed(1)}
  </span>
}

export function Buy({ product, shop, compact = false }) {
  const { id, title, isAvailable } = product
  const count = shop.cart[id]
  if (!isAvailable) return <Button disabled>Недоступно</Button>
  if (count) return (
    <div className="stepper">
      <IconButton aria-label={'Уменьшить количество ' + title} onClick={() => shop.change(id, -1)}><Remove /></IconButton>
      <b aria-live="polite">{count}</b>
      <IconButton aria-label={'Увеличить количество ' + title} onClick={() => shop.change(id, 1)}><Add /></IconButton>
    </div>
  )
  return (
    <Button className={compact ? 'buy-small' : ''} variant="contained"
      aria-label={'В корзину ' + title} onClick={() => shop.change(id, 1)}>
      <ShoppingBagOutlined />{!compact && 'В корзину'}
    </Button>
  )
}

function ProductCard({ product, shop }) {
  return (
    <article className="card">
      <PhotoBox product={product} shop={shop} />
      <div className="card-title">
        <h3><Link to={'/catalog/' + product.id}>{product.title}</Link></h3>
        <Rating product={product} />
      </div>
      <p>{product.description}</p>
      <div className="card-bottom"><Price product={product} /><Buy product={product} shop={shop} compact /></div>
    </article>
  )
}

export default function ProductList({ products, shop }) {
  return <div className="grid">
    {products.map(product => <ProductCard key={product.id} product={product} shop={shop} />)}
  </div>
}
