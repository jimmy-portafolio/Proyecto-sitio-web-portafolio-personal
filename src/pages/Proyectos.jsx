import "./Proyectos.css"
import {Link} from "react-router-dom"
/* --- import imagenes miniaturas --- */
import ecommerce_pequenio from "../assets/images/proyectos/ecommerce_pequenio.png"
import tareas_pequenio from "../assets/images/proyectos/tareas_pequenio.png"
import blog_pequenio from "../assets/images/proyectos/blog_pequenio.png"

function Proyectos() {
  const proyectos = [
    { 
      id: 1, 
      nombre: "E-commerce", 
      descripcion: "Tienda online con React",
      ruta: "/proyecto/ecommerce",
      imagen: ecommerce_pequenio
    },
    { 
      id: 2, 
      nombre: "App de Tareas", 
      descripcion: "Gestor de tareas diarias",
      ruta: "/proyecto/tareas",
      imagen: tareas_pequenio
    },
    { 
      id: 3, 
      nombre: "Blog Personal", 
      descripcion: "Blog con sistema de comentarios",
      ruta: "/proyecto/blog",
      imagen: blog_pequenio
    }
  ]
  return (
    <div className="proyectos-container">
    <h1>Mis Proyectos</h1>
    <div className="proyecto-grid">
      {proyectos.map(proyecto => (
        <div key={proyecto.id} className="proyecto-card">
          {/* Mostrar miniatura */}
          <img src={proyecto.imagen} alt={proyecto.nombre} />
          <h3>{proyecto.nombre}</h3>
          <p>{proyecto.descripcion}</p>
          <Link to={proyecto.ruta}>
            <button>Ver Detalles</button>
          </Link>
        </div>
      ))}
    </div>
  </div>
  )
}

export default Proyectos