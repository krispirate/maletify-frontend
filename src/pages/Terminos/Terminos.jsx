// Importamos el MISMO CSS que Privacidad para que se vean iguales
import "../Privacidad/Privacidad.css"; 

const Terminos = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <h1 className="legal-title">Términos y Condiciones</h1>
        <p className="legal-date">Última actualización: Octubre 2025</p>

        <div className="legal-content">
          <section>
            <h3>1. Aceptación de los términos</h3>
            <p>
              Al acceder y utilizar Maletify, aceptas estar sujeto a estos Términos y Condiciones. 
              Si no estás de acuerdo con alguna parte de estos términos, no deberás utilizar nuestro servicio.
            </p>
          </section>

          <section>
            <h3>2. Uso del servicio</h3>
            <p>
              Maletify es una herramienta para ayudar a la planificación de viajes. 
              No nos hacemos responsables por objetos olvidados o inclemencias del tiempo no previstas.
            </p>
          </section>

          <section>
            <h3>3. Cuentas de usuario</h3>
            <p>
              Eres responsable de mantener la confidencialidad de tu cuenta y contraseña. 
              Nos reservamos el derecho de suspender cuentas que violen nuestras políticas.
            </p>
          </section>

          <section>
            <h3>4. Modificaciones</h3>
            <p>
              Podemos actualizar estos términos en cualquier momento. Te notificaremos sobre cambios importantes 
              a través de nuestro sitio web o por correo electrónico.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terminos;