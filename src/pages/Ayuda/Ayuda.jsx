import { useState } from "react";
import { Link } from "react-router-dom";

import "./Ayuda.css";

const Ayuda = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // --- LISTA AMPLIADA DE 10 PREGUNTAS ---
  const faqs = [
    {
      pregunta: "¿Cómo creo una lista de viaje nueva?",
      respuesta: "Es muy fácil. Ve a la página de inicio o haz clic en 'Crear lista' en el menú. Solo necesitas ingresar tu destino, las fechas de tu viaje y el motivo (negocios o turismo). Nosotros generaremos los ítems automáticamente."
    },
    {
      pregunta: "¿Cómo funciona el clima inteligente?",
      respuesta: "Nuestro sistema se conecta a servicios meteorológicos globales en tiempo real. Si detectamos lluvia en tu destino para las fechas seleccionadas, te sugeriremos paraguas e impermeables. Si hace sol, te recordaremos el bloqueador y las gafas."
    },
    {
      pregunta: "¿Cómo agrego ítems manualmente?",
      respuesta: "Una vez generada tu lista, verás un botón flotante o una opción al final de cada categoría que dice 'Agregar otro objeto'. Escribe el nombre y se añadirá a tu equipaje inmediatamente."
    },
    {
      pregunta: "¿Puedo guardar mis listas para futuros viajes?",
      respuesta: "¡Sí! Todas tus listas se guardan automáticamente en la sección 'Mis Listas' de tu perfil. Puedes acceder a ellas en cualquier momento, incluso meses después de tu viaje."
    },
    {
      pregunta: "¿Puedo editar el destino o las fechas después de crear la lista?",
      respuesta: "Por el momento, las fechas y el destino son fijos para garantizar la precisión del pronóstico del clima. Si tus planes cambian radicalmente, te recomendamos crear una lista nueva para obtener sugerencias actualizadas."
    },
    {
      pregunta: "¿Cómo elimino una lista que ya no necesito?",
      respuesta: "Dirígete a la sección 'Mis Listas' en el menú de navegación. En cada tarjeta de viaje encontrarás un icono de papelera o un botón de eliminar. Al confirmarlo, la lista se borrará permanentemente."
    },
    {
      pregunta: "¿La aplicación tiene algún costo?",
      respuesta: "No, Maletify es actualmente 100% gratuita. Nuestra misión es ayudar a todos los viajeros a organizar sus aventuras sin preocupaciones ni costos ocultos."
    },
    {
      pregunta: "¿Puedo compartir mi lista con amigos o familiares?",
      respuesta: "Estamos trabajando en una función de 'Compartir' directa. Por ahora, puedes abrir tu lista y usar la función de impresión de tu navegador para guardarla como PDF y enviársela a quien quieras."
    },
    {
      pregunta: "¿Qué hago si olvidé mi contraseña?",
      respuesta: "No te preocupes. En la pantalla de 'Iniciar Sesión', encontrarás un enlace que dice '¿Olvidaste tu contraseña?'. Haz clic ahí e ingresa tu correo para recibir instrucciones de recuperación."
    },
    {
      pregunta: "¿Mis datos personales están seguros?",
      respuesta: "Absolutamente. En Maletify nos tomamos tu privacidad muy en serio. No compartimos tu información con terceros y tus datos de viaje se utilizan únicamente para generar tus recomendaciones de equipaje."
    }
  ];

  // Filtramos las preguntas
  const filteredFaqs = faqs.filter((item) => 
    item.pregunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.respuesta.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    
    <div className="help-page">
      
      {/* ENCABEZADO */}
      <div className="help-header">
        <div className="header-content">
          <h1 className="help-title">¿Cómo podemos ayudarte?</h1>
          <p className="help-subtitle">Encuentra respuestas rápidas a tus dudas sobre Maletify.</p>
          
          <div className="search-bar-container">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              className="search-input" 
              placeholder="Buscar una pregunta (ej. Clima, Cuenta, Gratis...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* LISTA DE PREGUNTAS */}
      <div className="faq-container">
        
        {filteredFaqs.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '1.1rem' }}>
            No encontramos resultados para "<b>{searchTerm}</b>". <br/> Intenta con otra palabra clave.
          </div>
        )}

        {filteredFaqs.map((item, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <h3>{item.pregunta}</h3>
              <span className="toggle-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>
            
            <div className="faq-answer">
              <p>{item.respuesta}</p>
            </div>
          </div>
        ))}
      </div>

      
      <div className="contact-banner">
  <h3>¿No encuentras lo que buscas?</h3>
  <p>Nuestro equipo de soporte está listo para ayudarte con tu equipaje.</p>

  <Link to="/Contacto" className="btn-contact">
    Contactar Soporte
  </Link>
</div>

    </div>
  );
};

export default Ayuda;