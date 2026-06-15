const mongoose = require('mongoose');

const uri = 'mongodb+srv://mcedes:Clavecita2026@cluster0.zisfazb.mongodb.net/camisApp?retryWrites=true&w=majority&appName=Cluster0';

async function conectarBD() {
  try {
    await mongoose.connect(uri);
    console.log('Conectado correctamente a MongoDB Atlas con Mongoose actualizado');
  } catch (error) {
    console.log('Error conectando con Mongoose:', error.message);
  }
}

module.exports = conectarBD;

