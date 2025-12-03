import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  // --- LÓGICA DEL SLIDER ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  const nextSlide = () => {
    setCurrentSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
  };

  return (
    
    <div className="home-page" >

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content" >
          <h1 className="hero-title">¡Somos Maletify!</h1>
          <p className="hero-subtitle">
            Te ayudaremos con la lista de objetos que tienes que llevar a tu destino para evitar olvidos. ¡Confía en nosotros!
          </p>
          <Link to="/elegir-destino" className="cta-button">
            Generar lista de viaje
          </Link>
        </div>
      </section>

      {/* SLIDER */}
      <section className="slider-section">
        <div className="slider-container">
          <div
            className="slider"
            style={{ transform: `translateX(-${currentSlide * (100 / totalSlides)}%)` }}
          >
            <img src="/assets/hero1.jpg" alt="viaje 1" />
            <img src="/assets/hero2.jpg" alt="viaje 2" />
            <img src="/assets/hero3.jpg" alt="viaje 3" />
          </div>

          <div className="slider-overlay-text">
            ¡NOSOTROS HACEMOS LA LISTA POR TI!
          </div>

          <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>&lt;</button>
          <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>&gt;</button>
        </div>
      </section>

      {/* --- NUEVA SECCIÓN: CÓMO FUNCIONA --- */}
      <section className="steps-section">
        <h2 className="section-title">¿Cómo funciona Maletify?</h2>
        <div className="steps-grid">
          
          <div className="step-card">
            <div className="step-icon">🌍</div>
            <h3>1. Elige tu destino</h3>
            <p>Dinos a dónde vas y cuántos días durará tu aventura.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">📋</div>
            <h3>2. Personaliza</h3>
            <p>Ajusta la lista según si vas por trabajo, ocio o con niños.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">🧳</div>
            <h3>3. ¡Empaca!</h3>
            <p>Ve marcando los objetos mientras los guardas y no olvides nada.</p>
          </div>

        </div>
      </section>

      {/* DESTINOS POPULARES */}
      <section className="popular-section">
        <h2 className="section-title">Destinos más populares en Octubre:</h2>
        <div className="popular-grid">
          <div className="popular-card">
            <img src="/assets/popular-paris.jpg" alt="Kyoto, Japón" />
            <div className="popular-card-content">
              <h4>Paris, Francia</h4>
              <p>En París, cada rincón susurra historia y cada luz convierte lo cotidiano en magia.</p>
            </div>
          </div>
          <div className="popular-card">
            <img src="/assets/popular-rio.jpg" alt="Nueva York, Estados Unidos" />
            <div className="popular-card-content">
              <h4>Rio, Brasil</h4>
              <p>Cada amanecer es una invitación a descubrir la magia entre montañas, mar y samba.</p>
            </div>
          </div>
          <div className="popular-card">
            <img src="/assets/popular-madrid.jpg" alt="Roma, Italia" />
            <div className="popular-card-content">
              <h4>Madrid, España</h4>
              <p>Ofrece una mezcla de historia y cultura con un clima agradable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NUEVA SECCIÓN: NEWSLETTER / PIE DE PÁGINA --- */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>🎒 Viaja inteligente</h2>
          <p>Únete hoy para guardar tus listas y recibir trucos de equipaje exclusivos.</p>
          
          <div className="newsletter-form">
            {/* Input visual (para que sepan que es con correo) */}
            <input type="email" placeholder="Tu correo electrónico" />
            
            {/* El botón ahora es un LINK que lleva a registrarse */}
            <Link to="/register" className="newsletter-button">
              Suscribirme
            </Link>
          </div>

        </div>
      </section>

    </div>
    
  );
};

export default Home;