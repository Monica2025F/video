import { useEffect, useState } from 'react';
import api from './services/api';
import GameList from './components/GameList';
import GameDetail from './components/GameDetail';

function App() {
  const [juegos, setJuegos] = useState([]);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/videojuegos')
      .then(res => setJuegos(res.data.data))
      .catch(err => setError(err.message));
  }, []);

  const handleSelect = (id) => {
    api.get(`/videojuegos/${id}`)
      .then(res => setJuegoSeleccionado(res.data.data))
      .catch(err => setError(err.message));
  };

  return (
    <div>
      <h1>Catálogo de Videojuegos</h1>
      {error && <p>Error: {error}</p>}
      <GameList juegos={juegos} onSelect={handleSelect} />
      <GameDetail juego={juegoSeleccionado} />
    </div>
  );
}

export default App;