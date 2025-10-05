import "./ProyectosDetalle.css"
import {Link} from "react-router-dom"
import blog_grande from "../assets/images/proyectos/blog_grande.png"

function ProyectosBlog() {
  return (
    <div className="proyecto-detalle-container">
       <button><Link to="/Proyectos" className="buttom-volver">Volver</Link></button>
      <h1>Blog Personal - Sistema de Contenidos</h1>
      <div className="proyecto-info">
        <img src={blog_grande} alt="Blog Personal" />
        <div className="proyecto-descripcion">
          <h2>Descripción del Proyecto</h2>
          <p>Blog personal con sistema de comentarios y panel de administración.</p>
          <ul>
            <li>Crear y editar artículos</li>
            <li>Sistema de comentarios</li>
            <li>Búsqueda y filtros</li>
            <li>Panel de administración</li>
          </ul>
          <div className="tecnologias">
            <h3>Tecnologías utilizadas:</h3>
            <span>React</span>
            <span>Express.js</span>
            <span>MySQL</span>
            <span>JWT</span>
          </div>
          <button>Ver Demo</button>
          <button>Código Fuente</button>
        </div>
      </div>
    </div>
  )
}

export default ProyectosBlog