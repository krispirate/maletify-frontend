import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* COLUMNA 1: MARCA Y DESCRIPCIÓN */}
        <div className="footer-col brand-col">
          <h3 className="footer-logo">Maletify</h3>
          <p className="footer-desc">
            Tu compañero inteligente para organizar equipajes perfectos. 
            Nunca más olvides nada en casa.
          </p>
          <div className="social-links">
            {/* Usamos enlaces externos ficticios */}
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">Twitter</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">Facebook</a>
          </div>
        </div>

        {/* COLUMNA 2: ENLACES RÁPIDOS */}
        <div className="footer-col links-col">
          <h4>Explorar</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/elegir-destino">Crear Lista</Link></li>
            <li><Link to="/register">Registrarse</Link></li>
            <li><Link to="/login">Iniciar Sesión</Link></li>
          </ul>
        </div>

        {/* COLUMNA 3: LEGAL Y AYUDA */}
        <div className="footer-col links-col">
          <h4>Soporte</h4>
          <ul>
            <li><Link to="/ayuda">Centro de Ayuda</Link></li>
            <li><Link to="/privacidad">Política de Privacidad</Link></li>
            <li><Link to="/terminos">Términos y Condiciones</Link></li>
            <li><Link to="/contacto">Contáctanos</Link></li>
          </ul>
        </div>

      </div>

      {/* BARRA INFERIOR DE COPYRIGHT */}
      <div className="footer-bottom">
        <p>© {currentYear} Maletify - Todos los derechos reservados.</p>
        <p className="made-with">Hecho con 💙 para viajeros.</p>
      </div>
    </footer>
  );
};

export default Footer;