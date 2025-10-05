import "./Contacto.css"

function Contacto() {
  return (
    <div className="contacto-container">
      <h1>Contacto</h1>
      <form className="contacto-form">
        <div className="form-group">
          <label>Nombre:</label>
          <input type="text" placeholder="Tu nombre" />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input type="email" placeholder="tu@email.com" />
        </div>
        <div className="form-group">
          <label>Mensaje:</label>
          <textarea placeholder="Tu mensaje"></textarea>
        </div>
        <button type="submit">Enviar Mensaje</button>
      </form>
    </div>
  )
}

export default Contacto