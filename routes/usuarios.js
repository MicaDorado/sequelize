const express = require("express");
const router = express.Router();
const { Usuario } = require("../models");

router.post("/", async (req, res) => {
  console.log("POST /usuarios recibido");
  try {
    const nuevoUsuario = await Usuario.create(req.body);
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al crear el usuario",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
});

module.exports = router;
