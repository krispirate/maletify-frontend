export default function HistorialCard({ lista, onOpen }) {
  return (
    <div
      className="card p-3 mb-3 shadow-sm"
      style={{ cursor: "pointer" }}
      onClick={() => onOpen(lista.id)}
    >
      <h5>Viaje a {lista.destino}</h5>
      <p className="text-muted mb-1">
        {lista.fechaInicio} → {lista.fechaFin}
      </p>
      <small className="text-muted">Items: {lista.itemsCount}</small>
    </div>
  );
}
