import { useForm } from "react-hook-form";
import { crearViaje } from "../../api/viajeApi";
import { generarLista } from "../../api/listaApi";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'; // <--- IMPORTANTE: Instala sweetalert2 si no lo tienes (npm install sweetalert2)
import "./ElegirDestino.css";

const ElegirDestino = () => {
  const { register, handleSubmit } = useForm();
  const { user } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // 1. Crear viaje
      const viajeId = await crearViaje({
        userId: user.id,
        destino: data.destino,
        fechaInicio: data.fechaInicio,
        fechaFin: data.fechaFin,
        tipoViaje: data.tipoViaje,
      });

      console.log("👉 Viaje creado:", viajeId);

      if (!viajeId) {
        Swal.fire('Error', 'No se pudo crear el viaje.', 'error');
        return;
      }

      // 2. Calcular duración en días
      const dias = Math.max(
        1,
        Math.ceil(
          (new Date(data.fechaFin) - new Date(data.fechaInicio)) /
            (1000 * 60 * 60 * 24)
        )
      );

      // 3. Generar lista (El backend validará aquí si tienes cupo)
      const listaId = await generarLista(
        viajeId,
        user.id,
        data.destino,
        dias
      );

      console.log("👉 Lista generada:", listaId);

      if (!listaId) {
        throw new Error("ID de lista inválido");
      }

      // 4. Redirigir si todo salió bien
      navigate(`/lista/${listaId}`);

    } catch (error) {
      console.error("Error en el proceso:", error);

      // --- MANEJO DE ERRORES (LÍMITE ALCANZADO) ---
      if (error.response && error.response.status === 403) {
        Swal.fire({
          title: '🔒 Límite Diario Alcanzado',
          html: `
            <p>Los usuarios gratuitos solo pueden generar <b>3 listas cada 24 horas</b>.</p>
            <p>¡No pares de viajar! Pásate a <b>PLUS</b> para generaciones ilimitadas.</p>
          `,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#ffc107', // Dorado
          cancelButtonColor: '#d33',
          confirmButtonText: '⭐ Ser PLUS ahora',
          cancelButtonText: 'Entendido'
        }).then((result) => {
          if (result.isConfirmed) {
            navigate('/suscripcion'); // O la ruta donde vendas el plan
          }
        });
      } else {
        // Error genérico
        Swal.fire({
            icon: 'error',
            title: 'Ups...',
            text: 'Hubo un problema al generar tu lista. Intenta nuevamente.'
        });
      }
    }
  };

  return (
    <div className="destination-page"
      style={{ backgroundImage: "url('/assets/plan-bg.jpg')" }}
    >
      <div className="destination-card">
        
        <div className="card-header-text">
          <h2 className="form-title">Planifica tu viaje</h2>
          <p className="form-subtitle">Dinos a dónde vas y prepararemos tu maleta.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="destination-form">
          
          {/* DESTINO */}
          <div className="form-group">
            <label className="custom-label">¿A dónde viajas?</label>
            <input
              type="text"
              {...register("destino", { required: true })}
              placeholder="Ej: París, Francia"
              className="custom-input location-input"
            />
          </div>

          {/* FECHAS (Lado a lado) */}
          <div className="dates-row">
            <div className="form-group">
              <label className="custom-label">Desde</label>
              <input
                type="date"
                {...register("fechaInicio", { required: true })}
                className="custom-input"
              />
            </div>

            <div className="form-group">
              <label className="custom-label">Hasta</label>
              <input
                type="date"
                {...register("fechaFin", { required: true })}
                className="custom-input"
              />
            </div>
          </div>

          {/* TIPO DE VIAJE */}
          <div className="form-group">
            <label className="custom-label">Motivo del viaje</label>
            <div className="select-wrapper">
              <select {...register("tipoViaje")} className="custom-input custom-select">
                <option value="turismo">🏖️ Turismo / Vacaciones</option>
                <option value="negocios">💼 Negocios / Trabajo</option>
              </select>
            </div>
          </div>

          {/* BOTÓN */}
          <button className="submit-btn">
            Generar mi lista de viaje 
          </button>
          
        </form>
      </div>
    </div>
  );
};

export default ElegirDestino;