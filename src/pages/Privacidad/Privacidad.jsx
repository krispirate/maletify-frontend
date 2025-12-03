import "./Privacidad.css";

const Privacidad = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">Política de Privacidad</h1>
        <p className="legal-date">Última actualización: Octubre 2025</p>

        <div className="legal-content">
          <section>
            <h3>1. Introducción</h3>
            <p>
              En Maletify, nos comprometemos a proteger tu información personal. 
              Esta política detalla cómo recopilamos, usamos y protegemos tus datos.
            </p>
          </section>

          <section>
            <h3>2. Información que recopilamos</h3>
            <p>
              Podemos recopilar información personal como tu nombre, dirección de correo electrónico 
              y preferencias de viaje cuando te registras en nuestra plataforma.
            </p>
          </section>

          <section>
            <h3>3. Uso de la información</h3>
            <p>
              Utilizamos tu información para generar listas de equipaje personalizadas, 
              mejorar nuestros servicios y enviarte actualizaciones importantes sobre tu cuenta.
            </p>
          </section>

          <section>
            <h3>4. Seguridad</h3>
            <p>
              Implementamos medidas de seguridad robustas para proteger tus datos contra el acceso no autorizado.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacidad;