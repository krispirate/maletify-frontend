import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { obtenerTodosUsuarios, cambiarPlanUsuario, obtenerDashboardStats } from "../../api/adminApi";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); // Empezamos en Dashboard para que se vea PRO
  const [usuarios, setUsuarios] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // CARGAR DATOS AL INICIAR
  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      const [usersData, statsData] = await Promise.all([
        obtenerTodosUsuarios(),
        obtenerDashboardStats()
      ]);
      setUsuarios(usersData);
      setStats(statsData);
    } catch (error) {
      console.error("Error cargando admin:", error);
      Swal.fire("Error", "No se pudo cargar la data del servidor", "error");
    } finally {
      setLoading(false);
    }
  };

  // CAMBIAR PLAN
  const handleTogglePlan = async (id, nombre) => {
    try {
      await cambiarPlanUsuario(id);
      
      // Actualización optimista en la tabla
      setUsuarios(usuarios.map(u => 
        u.idUsuario === id ? { ...u, plan: u.plan === "FREE" ? "PLUS" : "FREE" } : u
      ));

      // Actualizar stats también
      const newStats = await obtenerDashboardStats();
      setStats(newStats);

      const Toast = Swal.mixin({
        toast: true, position: 'top-end', showConfirmButton: false, timer: 2000
      });
      Toast.fire({ icon: 'success', title: `Plan de ${nombre} actualizado` });

    } catch (error) {
      Swal.fire("Error", "No se pudo cambiar el plan", "error");
    }
  };

  if (loading) return <div className="admin-loading">Cargando Centro de Mando...</div>;

  return (
    <div className="admin-layout">
      
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-header">
          <div className="admin-logo">
            <h2>MALETIFY</h2>
            <span className="admin-badge">ADMIN PRO</span>
          </div>
        </div>
        
        <nav className="admin-nav">
          <button 
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <span className="icon">📊</span> Dashboard
          </button>
          <button 
            className={`nav-item ${activeTab === "usuarios" ? "active" : ""}`}
            onClick={() => setActiveTab("usuarios")}
          >
            <span className="icon">👥</span> Usuarios BD
          </button>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="btn-back-web">← Salir</Link>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="admin-content">
        
        {/* --- PESTAÑA 1: DASHBOARD (NUEVO) --- */}
        {activeTab === "dashboard" && stats && (
          <div className="tab-pane fade-in">
            <div className="pane-header">
              <h1>Centro de Comando</h1>
              <p className="last-update">Última actualización: {new Date().toLocaleTimeString()}</p>
            </div>

            {/* KPI CARDS */}
            <div className="kpi-grid">
              <div className="kpi-card blue">
                <h3>Total Usuarios</h3>
                <div className="value">{stats.totalUsuarios}</div>
                <div className="trend">👥 Registrados en BD</div>
              </div>
              
              <div className="kpi-card gold">
                <h3>Ingresos Mensuales</h3>
                <div className="value">${stats.ingresosEstimados.toFixed(2)}</div>
                <div className="trend">💰 Estimado (PLUS x $9.99)</div>
              </div>

              <div className="kpi-card purple">
                <h3>Listas Generadas</h3>
                <div className="value">{stats.totalListas}</div>
                <div className="trend">🧳 Maletas creadas</div>
              </div>

              <div className="kpi-card green">
                <h3>Salud del Sistema</h3>
                <div className="value">99.9%</div>
                <div className="trend">🚀 Servidor Operativo</div>
              </div>
            </div>

            {/* GRÁFICOS SIMULADOS CON CSS */}
            <div className="charts-grid">
              
              {/* GRÁFICO 1: DISTRIBUCIÓN DE PLANES */}
              <div className="chart-card">
                <h3>Distribución de Suscripciones</h3>
                <div className="chart-content">
                  <div className="css-pie-chart" style={{
                      background: `conic-gradient(#ffc107 0% ${ (stats.usuariosPlus / stats.totalUsuarios) * 100 }%, #e0e0e0 0% 100%)`
                  }}>
                    <div className="inner-circle">{Math.round((stats.usuariosPlus / stats.totalUsuarios) * 100 || 0)}%</div>
                  </div>
                  <div className="chart-legend">
                    <div className="legend-item"><span className="dot gold"></span> PLUS ({stats.usuariosPlus})</div>
                    <div className="legend-item"><span className="dot gray"></span> FREE ({stats.usuariosFree})</div>
                  </div>
                </div>
              </div>

              {/* GRÁFICO 2: METAS DE VENTAS */}
              <div className="chart-card">
                <h3>Meta de Usuarios PLUS</h3>
                <div className="progress-container">
                    <div className="progress-label">
                        <span>Progreso Actual</span>
                        <span>{stats.usuariosPlus} / 100</span>
                    </div>
                    <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{width: `${(stats.usuariosPlus / 100) * 100}%`}}></div>
                    </div>
                    <p className="chart-note">Meta mensual: 100 suscriptores Plus</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* --- PESTAÑA 2: TABLA DE USUARIOS (CONECTADA) --- */}
        {activeTab === "usuarios" && (
          <div className="tab-pane fade-in">
            <div className="pane-header">
              <h1>Base de Datos de Usuarios</h1>
              <button className="btn-refresh" onClick={cargarDatos}>🔄 Refrescar</button>
            </div>

            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Usuario</th>
                    <th>Email</th>
                    <th>País</th>
                    <th>Plan</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map(u => (
                    <tr key={u.idUsuario}>
                      <td>#{u.idUsuario}</td>
                      <td className="fw-bold">{u.nombre}</td>
                      <td className="text-muted">{u.email}</td>
                      <td>{u.paisResidencia || "-"}</td>
                      <td>
                        <span className={`badge-plan ${u.plan ? u.plan.toLowerCase() : 'free'}`}>
                          {u.plan || "FREE"}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn-action-sm"
                          onClick={() => handleTogglePlan(u.idUsuario, u.nombre)}
                        >
                          {u.plan === "PLUS" ? "⬇️ Bajar a FREE" : "⭐ Subir a PLUS"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminPanel;