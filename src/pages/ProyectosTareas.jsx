import "./ProyectosDetalle.css"
import {Link} from "react-router-dom"
import tareas_grande from "../assets/images/proyectos/tareas_grande.png"

function ProyectosTareas() {
  return (
    <div className="proyecto-detalle-container">
       <button><Link to="/Proyectos" className="buttom-volver">Volver</Link></button>
      <h1>App de Tareas - Gestor Diario</h1>
      <div className="proyecto-info">
        <img src={tareas_grande} alt="App de Tareas" />
        <div className="proyecto-descripcion">
          <h2>Descripción del Proyecto</h2>
          <p>Aplicación para gestionar tareas diarias con recordatorios y categorías.</p>
          <ul>
            <li>Crear, editar y eliminar tareas</li>
            <li>Organizar por categorías</li>
            <li>Recordatorios y fechas límite</li>
            <li>Sincronización en la nube</li>
          </ul>
          <div className="tecnologias">
            <h3>Tecnologías utilizadas:</h3>
            <span>React</span>
            <span>Firebase</span>
            <span>CSS Modules</span>
            <span>Date-fns</span>
          </div>
          <button>Ver Demo</button>
          <button>Código Fuente</button>
        </div>
      </div>
    </div>
  )
}

export default ProyectosTareas