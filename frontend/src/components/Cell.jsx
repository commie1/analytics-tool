export default function Cell({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100px",
        height: "100px",
        fontSize: "2rem",
        cursor: "pointer"
      }}
    >
      {value}
    </button>
  );
}
