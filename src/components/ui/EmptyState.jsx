export default function EmptyState({ message = "Sin datos disponibles" }) {
  return (
    <div className="text-center text-muted py-5">
      <p>{message}</p>
    </div>
  );
}
