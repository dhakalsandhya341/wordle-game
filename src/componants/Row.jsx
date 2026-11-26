import Tile from "./Tile";
function Row({ guess, statuses }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }).map((_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ""}
          status={statuses[index] || ""}
        />
      ))}
    </div>
  );
}

export default Row;
