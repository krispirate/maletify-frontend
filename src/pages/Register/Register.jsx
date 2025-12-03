import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom"; // Añadimos Link
import "./Register.css"; // No olvides crear este CSS

const Register = () => {
  const {
    register: hookRegister,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { register } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await register(data.nombre, data.email, data.password);
      navigate("/login");
    } catch (error) {
      console.error("Error en registro:", error);
      alert("Error creando cuenta. Intenta de nuevo.");
    }
  };

  return (
    <div className="register-split-screen">
      
      {/* COLUMNA IZQUIERDA: IMAGEN E INSPIRACIÓN */}
      <div 
        className="register-image-side"
        style={{ backgroundImage: "url('/assets/register-bg.jpg')" }}
      >
        <div className="image-overlay-content">
          <h2 className="brand-title">Únete hoy</h2>
          <p className="brand-tagline">Crea listas ilimitadas y viaja sin preocupaciones.</p>
        </div>
      </div>

      {/* COLUMNA DERECHA: FORMULARIO */}
      <div className="register-form-side">
        <div className="register-form-container">
          
          <div className="register-header">
            <h1 className="h3 mb-2 fw-bold text-dark">Crear Cuenta</h1>
            <p className="text-muted">Rellena tus datos para comenzar.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
            
            {/* CAMPO NOMBRE */}
            <div className="form-group">
              <input
                type="text"
                placeholder="Nombre completo"
                {...hookRegister("nombre", {
                  required: "El nombre es obligatorio",
                  minLength: { value: 3, message: "Mínimo 3 caracteres" },
                })}
                className={`form-control form-control-lg rounded-pill ps-4 ${errors.nombre ? 'is-invalid' : ''}`}
              />
              {errors.nombre && <span className="error-msg">{errors.nombre.message}</span>}
            </div>

            {/* CAMPO EMAIL */}
            <div className="form-group">
              <input
                type="email"
                placeholder="Correo electrónico"
                {...hookRegister("email", {
                  required: "El correo es obligatorio",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Correo inválido",
                  },
                })}
                className={`form-control form-control-lg rounded-pill ps-4 ${errors.email ? 'is-invalid' : ''}`}
              />
              {errors.email && <span className="error-msg">{errors.email.message}</span>}
            </div>

            {/* CAMPO PASSWORD */}
            <div className="form-group">
              <input
                type="password"
                placeholder="Contraseña"
                {...hookRegister("password", {
                  required: "La contraseña es obligatoria",
                  minLength: { value: 6, message: "Mínimo 6 caracteres" },
                })}
                className={`form-control form-control-lg rounded-pill ps-4 ${errors.password ? 'is-invalid' : ''}`}
              />
              {errors.password && <span className="error-msg">{errors.password.message}</span>}
            </div>

            {/* BOTÓN DE REGISTRO */}
            <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-bold fs-6 mt-3">
              Registrarme
            </button>
          </form>

            {/* LINK PARA VOLVER AL LOGIN */}
            <p className="text-center text-muted mt-4 fs-6">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="text-primary fw-bold text-decoration-none">
                Inicia sesión aquí
              </Link>
            </p>

        </div>
      </div>
    </div>
  );
};

export default Register;