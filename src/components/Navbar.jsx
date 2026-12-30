import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>
        Trang chủ
      </NavLink>
      <NavLink to="/about">Giới thiệu</NavLink>
    </nav>
  )
}
