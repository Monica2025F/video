export default function GameItem({ juego, onClick }) {
  return (
    <div onClick={() => onClick(juego.id)}>
      <h3>{juego.titulo}</h3>
      <p>Precio: ${juego.precio}</p>
    </div>
  );
}