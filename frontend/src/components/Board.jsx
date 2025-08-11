import Cell from "./Cell";

export default function Board({ board, onClick }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 100px)",
        gap: "5px",
        justifyContent: "center"
      }}
    >
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          onClick={() => onClick(index)}
        />
      ))}
    </div>
  );
}
