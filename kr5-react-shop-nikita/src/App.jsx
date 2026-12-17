import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { changeCount, restoreCart } from './cart'
import { useSavedState } from './hooks/useSavedState'
import Header from './components/Header'
import { Home, Contacts, NotFound } from './pages/StorePages'
import Cart from './pages/Cart'
import Product from './pages/Product'

const Catalog = lazy(() => import('./pages/Catalog'))
const Order = lazy(() => import('./pages/Order'))

const emptyCart = {}
const emptyLikes = []

export default function App() {
  const { pathname, search } = useLocation()
  const [cart, setCart] = useSavedState('stones.cart', emptyCart, restoreCart)
  const [likes, setLikes] = useSavedState('stones.likes', emptyLikes, ids => ids.filter(Number.isSafeInteger))
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  function change(id, amount) {
    setCart(current => changeCount(current, id, amount))
  }
  function toggle(id) {
    setLikes(ids => ids.includes(id) ? ids.filter(n => n !== id) : [...ids, id])
  }

  const shop = { cart, change, likes, toggle }
  return (
    <>
      <a className="skip" href="#main">К содержимому</a>
      <Header count={count} liked={likes.length} />
      <main id="main" className="wrap">
        <Suspense fallback={<p>Загрузка страницы…</p>}>
          <Routes>
            <Route path="/" element={<Home shop={shop} />} />
            <Route path="/catalog" element={<Catalog shop={shop} />} />
            <Route path="/catalog/:productId" element={<Product shop={shop} />} />
            <Route path="/favorites" element={<Catalog favorites shop={shop} />} />
            <Route path="/cart" element={<Cart shop={shop} />} />
            <Route path="/order" element={<Order key={search} cart={cart} clearCart={() => setCart(emptyCart)} />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap">
          <span>© 2026 ShopProject</span>
          <span>Учебный магазин декоративных камней</span>
          <Link to="/contacts">Контакты</Link>
        </div>
      </footer>
    </>
  )
}
