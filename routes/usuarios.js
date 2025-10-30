const express = require('express');
const router = express.Router();
const pool = require('../db');

// (Opcional) si instalaste bcrypt:
// const bcrypt = require('bcrypt');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, nombre, correo FROM usuarios ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nombre, correo, contraseña } = req.body;
    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    // RECOMENDADO: hashear la contraseña antes de guardar.
    // si instalaste bcrypt, usa:
    // const saltRounds = 10;
    // const hashed = await bcrypt.hash(contraseña, saltRounds);

    const query = 'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING id, nombre, correo';
    const values = [nombre, correo, contraseña]; // cambiar contraseña -> hashed si usas bcrypt
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    if (err.code === '23505') { // unique_violation
      res.status(409).json({ error: 'Correo ya registrado' });
    } else {
      res.status(500).json({ error: 'Error al crear usuario' });
    }
  }
});

module.exports = router;
