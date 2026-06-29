export default function GameDetail({ juego }) {
  if (!juego) return <p>Selecciona un videojuego para ver su detalle</p>;

  return (
    <div>
      <h2>{juego.titulo}</h2>
      <p>Precio: ${juego.precio}</p>
      <p>Plataforma: {juego.plataforma}</p>
      <p>Stock: {juego.stock}</p>
      <p>Género: {juego.genero}</p>
      <p>{juego.descripcion}</p>
    </div>
  );
}