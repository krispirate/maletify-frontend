import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { crearListaPersonalizada } from "../../api/listaApi"; // <-- IMPORTAR API
import { useAuth } from "../../hooks/useAuth"; // <-- IMPORTAR AUTH (Necesitamos el ID del usuario)
import "./ListasPersonalizadas.css"; 

export default function ListasPersonalizadas() {
  const { user } = useAuth(); // <-- OBTENER USUARIO
  const [nombre, setNombre] = useState("");
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);
  const [isSaving, setIsSaving] = useState(false); // Estado de carga para feedback
  
  const navigate = useNavigate();

  const agregarItem = () => {
    if (item.trim() === "") return;
    setItems([...items, item]);
    setItem("");
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      agregarItem();
    }
  };

  const eliminarItem = (i) => {
    setItems(items.filter((_, index) => index !== i));
  };

  // --- FUNCIÓN GUARDAR MODIFICADA ---
  const guardarLista = async () => {
    if (!user || !user.id) {
      alert("Error: No estás identificado.");
      return;
    }

    setIsSaving(true); // Bloquear botón mientras guarda

    try {
      // Llamamos al Backend real
      await crearListaPersonalizada(user.id, nombre, items);
      
      // Éxito
      alert("¡Lista creada exitosamente!");
      navigate("/mis-listas"); // Ahora sí aparecerá allí porque viene de la BD
      
    } catch (error) {
      console.error("Error guardando lista:", error);
      alert("Hubo un error al guardar tu lista. Intenta de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="builder-page">
      <div className="builder-container">
        
        <div className="builder-header">
          <span className="header-icon">✨</span>
          <h1 className="builder-title">Diseñador de Listas</h1>
          <p className="builder-subtitle">
            Crea una lista personalizada desde cero para tus necesidades específicas.
          </p>
        </div>

        <div className="builder-card">
          
          <div className="form-section">
            <label className="input-label">Nombre de tu aventura</label>
            <input
              type="text"
              className="builder-input title-input"
              placeholder="Ej. Camping, Mochilero, Fin de semana..."
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="form-section">
            <label className="input-label">¿Qué necesitas llevar?</label>
            <div className="add-item-wrapper">
              <input
                type="text"
                className="builder-input item-input"
                placeholder="Escribe un objeto y presiona Enter..."
                value={item}
                onChange={(e) => setItem(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button className="btn-add" onClick={agregarItem}>+</button>
            </div>
          </div>

          <div className="items-area">
            <div className="items-header">
              <span>Tu Equipaje</span>
              <span className="items-count">{items.length} objetos</span>
            </div>

            {items.length === 0 ? (
              <div className="empty-list-placeholder">
                <p>Tu maleta está vacía. ¡Empieza a agregar cosas!</p>
              </div>
            ) : (
              <div className="items-grid">
                {items.map((it, index) => (
                  <div key={index} className="item-tag">
                    <span className="item-text">{it}</span>
                    <button
                      className="btn-remove-item"
                      onClick={() => eliminarItem(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="builder-footer">
            <button
              className="btn-save-list"
              onClick={guardarLista}
              disabled={!nombre || items.length === 0 || isSaving}
            >
              {isSaving ? "Guardando..." : "Guardar mi lista"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}