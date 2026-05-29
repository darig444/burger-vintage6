const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  'mongodb+srv://dariannagar08ctpa_db_user:dari1234@cluster0.mt0dlwu.mongodb.net/burgerVintage?retryWrites=true&w=majority'
)
.then(() => {
  console.log('✅ MongoDB conectado');
})
.catch((err) => {
  console.log('❌ Error MongoDB');
  console.log(err.message);
});

const HamburguesaSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  descripcion: String,
  imagen: String
});

const Hamburguesa = mongoose.model('Hamburguesa', HamburguesaSchema);

app.get('/hamburguesas', async (req, res) => {
  try {
    const hamburguesas = await Hamburguesa.find();
    res.json(hamburguesas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/hamburguesas', async (req, res) => {
  try {
    const nueva = new Hamburguesa(req.body);
    await nueva.save();
    res.json(nueva);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log('🚀 Servidor funcionando en puerto 5000');
});