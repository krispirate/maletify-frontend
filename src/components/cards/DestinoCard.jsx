export default function DestinoCard({ destino, onSelect }) {
  return (
    <div
      className="card shadow-sm p-3 mb-3 cursor-pointer"
      onClick={() => onSelect(destino)}
      style={{ cursor: "pointer" }}
    >
      <h5>{destino.nombre}</h5>
      <p className="text-muted">{destino.descripcion}</p>
    </div>
  );
}
