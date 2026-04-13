const express = require('express');
const app = express();

// Render asigna un puerto automáticamente en la variable process.env.PORT
// Si no existe (como en local), usamos el 3000
const PORT = process.env.PORT || 3000;

// Middleware para procesar archivos JSON si enviamos datos
app.use(express.json());

// Ruta principal para probar que el servidor responde
app.get('/', (req, res) => {
    res.send('<h1>Servidor desplegado con éxito</h1><p>Esta es la práctica de Emmanuel para Programación Web.</p>');
});

// Una ruta extra para demostrar funcionalidad de API
app.get('/api/saludo', (req, res) => {
    res.json({
        usuario: "Emmanuel",
        mensaje: "Hola desde el backend",
        estado: "Conectado"
    });
});

// Ponemos el servidor a escuchar
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});


