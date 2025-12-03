export default function SelectField({
  label,
  name,
  value,
  onChange,
  options = [],
  error = ""
}) {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}

      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`form-select ${error ? "is-invalid" : ""}`}
      >
        <option value="">Seleccione una opción...</option>
        {options.map((op) => (
          <option key={op.value} value={op.value}>
            {op.label}
          </option>
        ))}
      </select>

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
