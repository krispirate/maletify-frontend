export default function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  error = ""
}) {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}

      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        className={`form-control ${error ? "is-invalid" : ""}`}
        placeholder={placeholder}
      />

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}
