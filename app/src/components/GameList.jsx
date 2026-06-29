import GameItem from './GameItem';

export default function GameList({ juegos, onSelect }) {
  if (juegos.length === 0) return <p>No hay videojuegos disponibles.</p>;

  return (
    <div>
      {juegos.map(j => (
        <GameItem key={j.id} juego={j} onClick={onSelect} />
      ))}
    </div>
  );
}