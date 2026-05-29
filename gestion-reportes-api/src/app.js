const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        estado: 'OK', 
        mensaje: 'Servidor de FaciliTrack funcionando correctamente',
        timestamp: new Date()
    });
});

app.use('/api/reportes', require('./routes/reportes.routes'));

app.use('/api/espacios', require('./routes/espacios.routes'));

app.use('/api/grupos', require('./routes/grupos.routes'));


app.listen(PORT, async () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    await testConnection();
});