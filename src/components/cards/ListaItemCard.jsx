export default function ListaItemCard({
  item,
  onTogglePacked
}) {
  return (
    <div className="card p-3 mb-2 shadow-sm">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h6 className="mb-0">{item.nombre}</h6>
          <small className="text-muted">{item.categoria}</small>
        </div>

        <input
          type="checkbox"
          checked={item.empacado}
          onChange={onTogglePacked}
        />
      </div>
    </div>
  );
}
