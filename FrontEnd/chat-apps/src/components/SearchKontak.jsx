import "../index.css";

export default function SearchKontak({ placeholder, type, className }) {
  return (
    <div className="search-container">
      <input placeholder={placeholder} type={type} className="search" />
    </div>
  );
}
