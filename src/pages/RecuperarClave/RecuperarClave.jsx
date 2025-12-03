import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

export default function RecuperarClave() {
  const { register, handleSubmit } = useForm();
  const [sent, setSent] = React.useState(false);

  const onSubmit = () => {
    setSent(true);
  };

  return (
    <div className="container col-md-5 mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Recuperar Contraseña</h2>

        {!sent ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <p>Introduce tu email y te enviaremos instrucciones.</p>

            <div className="mb-3">
              <label>Email</label>
              <input
                className="form-control"
                type="email"
                {...register("email", { required: true })}
              />
            </div>

            <button className="btn btn-primary w-100">Enviar</button>
          </form>
        ) : (
          <div className="alert alert-success text-center">
            Si el email existe, se enviarán instrucciones.
          </div>
        )}

        <div className="text-center mt-3">
          <Link to="/login">Volver al Login</Link>
        </div>
      </div>
    </div>
  );
}
