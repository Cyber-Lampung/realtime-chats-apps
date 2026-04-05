export default function Input({ placeholder, type, className, onChange }) {
  return (
    <input
      placeholder={placeholder}
      type={type}
      className={className}
      onChange={onChange}
    />
  );
}
