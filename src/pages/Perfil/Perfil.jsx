import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useForm } from "react-hook-form";
import { contarListas } from "../../api/listaApi";        // Para estadísticas
import { actualizarUsuario, obtenerUsuario } from "../../api/usuarioApi"; // <--- IMPORTANTE: obtenerUsuario
import Swal from "sweetalert2";
import "./Perfil.css";

const Perfil = () => {
  // 1. Extraemos usuario y función de actualización del contexto
  const { user, updateUserProfile } = useAuth(); 
  
  const [conteoViajes, setConteoViajes] = useState(0);
  const defaultAvatar = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
  
  // 2. Configuración del formulario
  const { register, handleSubmit, reset } = useForm({ 
    defaultValues: {
        nombre: user?.nombre || "",
        email: user?.email || "",
        pais: user?.paisResidencia || "" 
    } 
  });

  // 3. EFECTO PRINCIPAL: Cargar datos frescos y estadísticas
  useEffect(() => {
    if (user?.id) {
        
        // A. Cargar conteo de listas
        contarListas(user.id)
            .then(numero => setConteoViajes(numero))
            .catch(err => console.error("Error stats:", err));

        // B. ¡CRÍTICO! Consultar al Backend el estado REAL del usuario (Plan, Rol, etc.)
        obtenerUsuario(user.id)
            .then((usuarioFresco) => {
                // Comparamos el plan de la BD con el que tenemos en memoria
                const planMemoria = user.plan || "FREE";
                const planBaseDatos = usuarioFresco.plan || "FREE";

                // Si son diferentes, actualizamos la memoria (Contexto)
                if (planBaseDatos !== planMemoria) {
                    console.log(`Actualizando plan de ${planMemoria} a ${planBaseDatos}`);
                    updateUserProfile({ plan: planBaseDatos });
                }
            })
            .catch(err => console.error("Error refrescando usuario:", err));

        // C. Sincronizar formulario con los datos actuales
        reset({
            nombre: user.nombre,
            email: user.email,
            pais: user.paisResidencia
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, reset]); // Se ejecuta al cargar o cambiar de usuario

  // 4. GUARDAR CAMBIOS (NOMBRE / PAÍS)
  const onSubmit = async (data) => {
    try {
        // A. Guardar en Backend
        await actualizarUsuario(user.id, {
            nombre: data.nombre,
            pais: data.pais
        });

        // B. Actualizar Frontend (Contexto) instantáneamente
        updateUserProfile({ 
            nombre: data.nombre, 
            paisResidencia: data.pais 
        });

        // C. Feedback
        Swal.fire({
            icon: 'success',
            title: '¡Guardado!',
            text: 'Tu perfil se ha actualizado correctamente.',
            timer: 1500,
            showConfirmButton: false
        });

    } catch (error) {
        console.error("Error al guardar:", error);
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudieron guardar los cambios.'
        });
    }
  };

  // Determinar color del plan para visualización
  const esPlus = user?.plan === 'PLUS';

  return (
    <div className="profile-dashboard">
      <div className="dashboard-card">
        
        {/* --- SIDEBAR (IZQUIERDA) --- */}
        <div className="dashboard-sidebar">
          <div className="sidebar-header">
            <div className="avatar-wrapper">
              <img src={defaultAvatar} alt="Profile" className="avatar-img" />
              <button className="btn-edit-avatar" type="button">✏️</button>
            </div>
            
            {/* Nombre dinámico */}
            <h2 className="user-name">{user?.nombre || "Usuario"}</h2>
            
            <p className="user-role">
                {user?.rol === 'ADMIN' ? 'Administrador' : 'Viajero Frecuente'}
            </p>
          </div>

          <div className="sidebar-stats">
            <div className="stat-row">
              <span className="stat-label">Listas creadas</span>
              <span className="stat-value">{conteoViajes}</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-row">
              <span className="stat-label">Miembro desde</span>
              <span className="stat-value">2025</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Plan Actual</span>
              {/* Renderizado condicional del estilo del plan */}
              <span 
                className="stat-value" 
                style={{
                    color: esPlus ? '#ffc107' : '#6c757d', 
                    fontWeight: esPlus ? 'bold' : 'normal',
                    textShadow: esPlus ? '0px 0px 5px rgba(255, 193, 7, 0.4)' : 'none'
                }}
              >
                {user?.plan || "FREE"}
              </span>
            </div>
          </div>
        </div>

        {/* --- CONTENIDO (DERECHA) --- */}
        <div className="dashboard-content">
          <div className="content-header">
            <h1 className="page-title">Configuración de la cuenta</h1>
            <p className="page-subtitle">Gestiona tu información personal y preferencias de viaje.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="dashboard-form">
            
            <div className="form-row">
              <div className="form-group">
                <label>Nombre Completo</label>
                <input 
                    className="dashboard-input" 
                    {...register("nombre", { required: true })} 
                />
              </div>

              <div className="form-group">
                <label>Correo Electrónico</label>
                <input 
                    className="dashboard-input" 
                    {...register("email")} 
                    readOnly 
                    style={{opacity: 0.7, cursor: 'not-allowed', backgroundColor: '#f0f0f0'}} 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label>País de Residencia</label>
                <input 
                    className="dashboard-input" 
                    placeholder="Ej. Perú" 
                    {...register("pais")} 
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-save-changes" type="submit">
                Guardar cambios
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Perfil;
