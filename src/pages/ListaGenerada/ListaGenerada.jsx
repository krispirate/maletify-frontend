import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { 
  obtenerLista, 
  marcarItemEmpacado, 
  agregarItemManual, 
  eliminarItem 
} from "../../api/listaApi";
import Loader from "../../components/ui/Loader";
import "./ListaGenerada.css";

const ListaGenerada = () => {
  const { listaId } = useParams();
  const [lista, setLista] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newItemName, setNewItemName] = useState(""); // Estado para el input

  // Función para recargar la lista (útil tras agregar/borrar)
  const reloadList = async () => {
    try {
      const data = await obtenerLista(listaId);
      setLista(data);
    } catch (error) {
      console.error("Error recargando:", error);
    }
  };

  useEffect(() => {
    if (!listaId) return;
    const loadList = async () => {
      try {
        const data = await obtenerLista(listaId);
        setLista(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    loadList();
  }, [listaId]);

  // EMPACAR
  const handleToggleItem = async (detalleId) => {
    const item = lista.detalles.find(d => d.id === detalleId);
    if (!item) return;
    const nuevoEstado = !item.empacado;
    
    const nuevosDetalles = lista.detalles.map((d) =>
      d.id === detalleId ? { ...d, empacado: nuevoEstado } : d
    );
    setLista({ ...lista, detalles: nuevosDetalles });

    try {
      await marcarItemEmpacado(listaId, detalleId, nuevoEstado);
    } catch (error) {
      console.error("Error:", error);
      // Opcional: revertir o recargar
    }
  };

  // AGREGAR
  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    try {
      await agregarItemManual(listaId, newItemName);
      setNewItemName(""); // Limpiar input
      await reloadList(); // Recargar para ver el nuevo ID y dato
    } catch (error) {
      alert("Error al agregar ítem");
    }
  };

  // ELIMINAR
  const handleDeleteItem = async (detalleId) => {
    if (!window.confirm("¿Borrar este objeto?")) return;
    
    // Optimismo visual: lo quitamos de la lista inmediatamente
    const filtrados = lista.detalles.filter(d => d.id !== detalleId);
    setLista({ ...lista, detalles: filtrados });

    try {
      await eliminarItem(listaId, detalleId);
    } catch (error) {
      alert("Error eliminando");
      reloadList(); // Revertir si falla
    }
  };

  if (loading) return <div className="loader-container"><Loader /></div>;
  if (!lista) return <div className="error-msg">Lista no encontrada.</div>;

  const itemsEmpacados = lista.detalles.filter(d => d.empacado).length;
  const totalItems = lista.detalles.length;

  return (
    <div className="packing-page">
      <div className="packing-container">
        
        <div className="list-header">
          <div className="header-icon">🧳</div>
          <div className="header-info">
            <h1 className="list-title">{lista.nombreLista}</h1>
            <div className="list-meta">
              <span className="status-badge active">Activo</span>
              <span className="item-count-label">{itemsEmpacados} / {totalItems} empacados</span>
            </div>
          </div>
        </div>

        <div className="items-grid">
          {lista.detalles.map((d) => (
            <div key={d.id} className={`item-card ${d.empacado ? "is-packed" : ""}`}>
              <div className="item-content">
                <div className="visual-checkbox">{d.empacado && "✓"}</div>
                <div className="item-text">
                  <strong className="item-name">{d.item.nombre}</strong>
                  {d.cantidad > 1 && <span className="item-quantity">x{d.cantidad}</span>}
                </div>
              </div>
              
              <div className="item-actions">
                <button 
                  className={`btn-action ${d.empacado ? "btn-packed" : "btn-pack"}`}
                  onClick={() => handleToggleItem(d.id)}
                >
                  {d.empacado ? "Listo" : "Empacar"}
                </button>
                
                {/* Botón Eliminar (X) */}
                <button 
                  className="btn-delete"
                  onClick={() => handleDeleteItem(d.id)}
                  title="Eliminar de la lista"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FORMULARIO PARA AGREGAR NUEVO */}
        <form className="add-item-form" onSubmit={handleAddItem}>
          <input 
            type="text" 
            className="add-input"
            placeholder="¿Olvidaste algo? Agrégalo aquí..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
          />
          <button type="submit" className="btn-add-new">
            +
          </button>
        </form>

      </div>
    </div>
  );
};

export default ListaGenerada;