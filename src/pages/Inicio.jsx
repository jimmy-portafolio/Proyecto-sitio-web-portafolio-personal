import "./Inicio.css"
import {Link} from "react-router-dom"

function Inicio() {
  return (
    <div className="inicio-container">
      <h1>Bienvenido a Mi Portfolio</h1>
      <p>Desarrollador Full Stack especializado en React</p>
      <Link to="/Proyectos" className="Link"><button>Ver Mis Proyectos</button></Link>
    </div>
  )
}

export default Inicio