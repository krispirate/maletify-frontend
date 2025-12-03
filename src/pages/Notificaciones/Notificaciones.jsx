import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { obtenerNotificaciones, eliminarNotificacion } from "../../api/notificacionApi";
import "./Notificaciones.css";

const Notificaciones = () => {
  const { user } = useAuth();
  const [notificaciones, setNotificaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar datos reales — envuelto en useCallback para que no cambie en cada render
  const cargarDatos = useCallback(async () => {
    if (!user?.id) return;

    try {
      const data = await obtenerNotificaciones(user.id);

      // Procesar notificaciones
      const procesadas = data.map(n => {
        let contenido = { titulo: "Notificación", mensaje: "...", tipo: "info" };

        try {
          contenido = JSON.parse(n.payloadJson);
        } catch (e) {
          console.error("Error parsing JSON notification", e);
        }

        return {
          id: n.id,
          ...contenido,
          fecha: n.fechaEnvio,
          leido: false
        };
      });

      setNotificaciones(procesadas);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }

  }, [user]);

  // Ejecutar carga cuando el usuario esté disponible
  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  // Tiempo relativo
  const calcularTiempo = (fechaIso) => {
    const fecha = new Date(fechaIso);
    const ahora = new Date();
    const difMinutos = Math.floor((ahora - fecha) / 60000);

    if (difMinutos < 1) return "hace un momento";
    if (difMinutos < 60) return `hace ${difMinutos} min`;
    const difHoras = Math.floor(difMinutos / 60);
    if (difHoras < 24) return `hace ${difHoras} h`;
    return `hace ${Math.floor(difHoras / 24)} días`;
  };

  // Borrar notificación (optimista)
  const handleBorrar = async (id) => {
    setNotificaciones(prev => prev.filter(n => n.id !== id));

    try {
      await eliminarNotificacion(id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="notifications-page">
      <div className="notifications-card">

        <div className="notifications-header">
          <div className="header-left">
            <span className="header-icon">🔔</span>
            <h2 className="header-title">Notificaciones</h2>
            {notificaciones.length > 0 &&
              <span className="badge-count">{notificaciones.length}</span>}
          </div>
        </div>

        <div className="notifications-list">
          {loading ? (
            <div style={{ padding: 40, textAlign: "center", color: "#999" }}>
              Cargando...
            </div>
          ) : notificaciones.length === 0 ? (
            <div className="empty-state">
              <span className="empty-emoji">📭</span>
              <p>No tienes notificaciones nuevas</p>
            </div>
          ) : (
            notificaciones.map((notif) => (
              <div
                key={notif.id}
                className={`notification-item ${!notif.leido ? "unread" : ""}`}
              >

                <div className="notif-icon-area">
                  <div className={`icon-circle type-${notif.tipo || "info"}`}>
                    {notif.tipo === "alerta" && "!"}
                    {notif.tipo === "info" && "i"}
                    {notif.tipo === "success" && "✓"}
                  </div>
                </div>

                <div className="notif-content">
                  <div className="notif-top">
                    <h4 className="notif-title">{notif.titulo}</h4>
                    <span className="notif-time">{calcularTiempo(notif.fecha)}</span>
                  </div>
                  <p className="notif-message">{notif.mensaje}</p>
                </div>

                <button
                  className="btn-delete-item"
                  onClick={() => handleBorrar(notif.id)}
                >
                  ×
                </button>

              </div>
            ))
          )}
        </div>

        <div className="notifications-footer">
          <Link to="/perfil" className="btn-back-profile">
            Volver al perfil
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Notificaciones;
