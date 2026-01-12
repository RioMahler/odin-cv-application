export default function Output({ value, label, title }) {
  return (
    <div>
      <h3>{label}</h3>
      <p id={title}>{value}</p>
    </div>
  );
}
