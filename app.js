const express = require("express");
const { sequelize } = require("./models");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const usuarioRoutes = require("./routes/usuarios");

app.use(express.json());


app.use("/usuarios", usuarioRoutes);

app.get("/", (req, res) => {
  res.send("API Sequelize funcionando 🚀");
});

sequelize
  .sync({ force: false })
  .then(() => {
    console.log("🗄️ Tablas sincronizadas con la base de datos");
    app.listen(PORT, () => {
      console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error al sincronizar con la base de datos:", error);
  });
