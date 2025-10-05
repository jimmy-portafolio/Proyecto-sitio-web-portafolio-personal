import "./NotFound.css"
import {Link} from "react-router-dom"

function NotFound() {
  return (
    <div className="notfound-container">
      <h1>Error 404</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/">Vover al Inicio</Link>
    </div>
  )
}

export default NotFound