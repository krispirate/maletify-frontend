import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom"; // Importamos Link
import "./Login.css"; // Importante: Crear este archivo CSS

const Login = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      navigate("/");
    } catch (error) {
      console.error("Error en login:", error);
      alert("Error iniciando sesión. Revisa tus credenciales.");
    }
  };

  return (
    <div className="login-split-screen">
      
      {/* COLUMNA IZQUIERDA: IMAGEN E INSPIRACIÓN */}
<div 
      className="login-image-side" 
      style={{ backgroundImage: "url('/assets/login-bg.jpg')" }}
    >
      <div className="image-overlay-content">
        <h2 className="brand-title">Maletify</h2>
        <p className="brand-tagline">Tu próxima aventura comienza con una maleta perfecta.</p>
      </div>
    </div>

      {/* COLUMNA DERECHA: FORMULARIO */}
      <div className="login-form-side">
        <div className="login-form-container">
          <div className="login-header">
            <h1 className="h3 mb-3 fw-bold text-dark">¡Hola de nuevo!</h1>
            <p className="text-muted mb-4">Inicia sesión para acceder a tus listas.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-3">
            <div className="form-group">
              <label className="form-label visually-hidden">Correo electrónico</label>
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                {...register("email", { required: true })}
                className="form-control form-control-lg rounded-pill ps-4"
              />
            </div>

            <div className="form-group">
              <label className="form-label visually-hidden">Contraseña</label>
              <input
                type="password"
                placeholder="Contraseña"
                {...register("password", { required: true })}
                className="form-control form-control-lg rounded-pill ps-4"
              />
            </div>

            <div className="d-flex justify-content-between align-items-center mb-2 mt-2 fs-6">
                {/* Opción futura */}
               {/* <a href="#" className="text-decoration-none text-primary small fw-bold">¿Olvidaste tu contraseña?</a> */}
            </div>

            <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-bold fs-6">
              Entrar
            </button>
          </form>

          <p className="text-center text-muted mt-5 fs-6">
            ¿Aún no tienes cuenta?{" "}
            {/* Asegúrate de que la ruta sea la correcta para tu registro */}
            <Link to="/register" className="text-primary fw-bold text-decoration-none">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;