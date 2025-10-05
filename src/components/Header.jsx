import "./Header.css"
import {Link} from "react-router-dom"

function Header() {
  return (
    <header>
        <Link to="/" className="Link"><h1>Mi Portfolio</h1></Link>
        <nav>
            <ul>
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/Proyectos">Proyectos</Link></li>
                <li><Link to="/SobreMi">Sobre Mi</Link></li>
                <li><Link to="/Contacto">Contacto</Link></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header