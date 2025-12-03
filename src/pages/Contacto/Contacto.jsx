import "./Contacto.css";

const Contacto = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensaje enviado (Simulado)");
  };

  return (
    <div 
      className="contact-page"
    >
      <div className="contact-card">
        
        {/* COLUMNA IZQUIERDA: INFORMACIÓN */}
        <div className="contact-info">
          <div className="info-header">
            <h1 className="contact-title">Hablemos</h1>
            <p className="contact-text">
              ¿Tienes dudas sobre tu equipaje o sugerencias para la app? 
              Estamos aquí para escucharte.
            </p>
          </div>

          <div className="info-items">
            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <h4>Ubicación</h4>
                <p>Lima, Perú</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>soporte@maletify.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">⏰</span>
              <div>
                <h4>Horario</h4>
                <p>Lun - Vie: 9am - 6pm</p>
              </div>
            </div>
          </div>
          
          {/* Decoración extra abajo */}
          <div className="info-footer">
            <p>Maletify © 2025</p>
          </div>
        </div>

        {/* COLUMNA DERECHA: FORMULARIO */}
        <div className="contact-form-wrapper">
          <h2 className="form-title">Envíanos un mensaje</h2>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Nombre Completo</label>
              <input type="text" className="form-input" placeholder="Tu nombre" />
            </div>
            
            <div className="form-group">
              <label>Correo Electrónico</label>
              <input type="email" className="form-input" placeholder="tucorreo@ejemplo.com" />
            </div>

            <div className="form-group">
              <label>Tu Mensaje</label>
              <textarea className="form-input form-textarea" placeholder="¿En qué podemos ayudarte?"></textarea>
            </div>

            <button type="submit" className="btn-submit">Enviar Mensaje</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contacto;