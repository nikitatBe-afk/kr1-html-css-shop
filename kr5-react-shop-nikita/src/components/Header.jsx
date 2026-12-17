import { Link, NavLink } from 'react-router-dom'
import { Badge, IconButton } from '@mui/material'
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'

export default function Header({ count, liked }) {
  return (
    <header>
      <div className="wrap header-inner">
        <Link to="/" className="logo">
          <img width="42" height="36" src={import.meta.env.BASE_URL + 'stone.svg'} alt="" />
          ShopProject
        </Link>
        <nav aria-label="Основное меню">
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>
        <div className="tools">
          <IconButton component={NavLink} to="/favorites" color="inherit" aria-label="Избранное">
            <Badge badgeContent={liked} color="primary"><FavoriteBorderRounded /></Badge>
          </IconButton>
          <NavLink className="cart-link" to="/cart" aria-label={'Корзина, товаров ' + count}>
            <ShoppingBagOutlined /><span>Корзина</span><b>{count}</b>
          </NavLink>
        </div>
      </div>
    </header>
  )
}
