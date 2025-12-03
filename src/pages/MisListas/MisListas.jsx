import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import api from "../../api/axiosConfig";
import { useAuth } from "../../hooks/useAuth";
import "./MisListas.css"; 

const MisListas = () => {
  const { user } = useAuth();
  const [listas, setListas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/api/listas/usuario/${user.id}`);
        setListas(res.data || []);
      } catch (e) {
        console.error("Error cargando listas:", e);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) load();
  }, [user]);

  const formatearFecha = (fechaString) => {
    if (!fechaString) return "";
    const fecha = new Date(fechaString);
    // Formato ejemplo: 25 de noviembre, 2025
    return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(fecha);
  };

  const obtenerVarianteColor = (index) => {
    const variantes = ['blue', 'purple', 'orange', 'green'];
    return variantes[index % variantes.length];
  };

  return (
    <div className="my-lists-page">
      <div className="my-lists-container">
        
        <div className="page-header">
          <h2 className="page-title">Mis Aventuras</h2>
          <p className="page-subtitle">Gestiona y revisa todas tus listas de equipaje.</p>
        </div>

        {loading ? (
          <div className="loading-state"><div className="spinner"></div>Cargando...</div>
        ) : listas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🌍</div>
            <h3>Tu pasaporte de aventuras está vacío</h3>
            <p>¡Es hora de explorar el mundo! Crea tu primera lista ahora.</p>
            <Link to="/elegir-destino" className="btn-create-new">
              + Crear nueva lista
            </Link>
          </div>
        ) : (
          <div className="lists-grid">
            {listas.map((l, index) => {
              const variante = obtenerVarianteColor(index);
              
              return (
                <div key={l.id} className={`trip-card-centered variant-${variante}`}>
                  
                  {/* CABECERA DE COLOR (Solo decorativa ahora) */}
                  <div className="card-header-color"></div>
                  
                  <div className="card-body-centered">
                    {/* TÍTULO */}
                    <h5 className="trip-title-center">{l.nombreLista}</h5>
                    
                    {/* ESTADO (BADGE) */}
                    <span className="status-badge-center">
                      ✨ Lista generada
                    </span>

                    {/* FECHA */}
                    <p className="trip-date-center">
                      Creado el {formatearFecha(l.fechaCreacion)}
                    </p>

                    <div className="card-spacer"></div>

                    <Link to={`/lista/${l.id}`} className="btn-view-details-center">
                      Ver Equipaje
                    </Link>
                  </div>

                </div>
              );
            })}
            
            {/* TARJETA "CREAR NUEVO" */}
            <Link to="/elegir-destino" className="create-card-centered">
              <div className="create-content">
                <div className="plus-circle">+</div>
                <span>Nueva Aventura</span>
              </div>
            </Link>

          </div>
        )}
      </div>
    </div>
  );
};

export default MisListas;