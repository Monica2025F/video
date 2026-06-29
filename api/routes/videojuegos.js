const express = require('express');
const router = express.Router();
const Videojuego = require('../models/Videojuego');

// GET todos los videojuegos
router.get('/', async (req, res) => {
  try {
    const juegos = await Videojuego.findAll();
    res.json({ estado: true, data: juegos });
  } catch (error) {
    res.status(500).json({ estado: false, error: error.message });
  }
});

// GET videojuego por ID
router.get('/:id', async (req, res) => {
  try {
    const juego = await Videojuego.findByPk(req.params.id);
    if (juego) {
      res.json({ estado: true, data: juego });
    } else {
      res.status(404).json({ estado: false, error: 'Videojuego no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ estado: false, error: error.message });
  }
});

module.exports = router;