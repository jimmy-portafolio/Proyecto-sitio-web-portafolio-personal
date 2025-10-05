import "./ProyectosDetalle.css"
import {Link} from "react-router-dom"
/*---- importar imagen----- */
import ecommerce_grande from "../assets/images/proyectos/ecommerce_grande.png"

function ProyectosEcommerce() {
  return (
    <div className="proyecto-detalle-container">
      <button><Link to="/Proyectos" className="buttom-volver">Volver</Link></button>
      <h1>E-commerce - Tienda Online</h1>
      <div className="proyecto-info">
        <img src={ecommerce_grande} alt="E-commerce" />
        <div className="proyecto-descripcion">
          <h2>Descripción del Proyecto</h2>
          <p>Tienda online completa desarrollada con React, Node.js y MongoDB.</p>
          <ul>
            <li>Carrito de compras</li>
            <li>Pasarela de pagos</li>
            <li>Panel de administración</li>
            <li>Sistema de usuarios</li>
          </ul>
          <div className="tecnologias">
            <h3>Tecnologías utilizadas:</h3>
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>Stripe</span>
          </div>
          <button>Ver Demo</button>
          <button>Código Fuente</button>
        </div>
      </div>
    </div>
  )
}

export default ProyectosEcommerce