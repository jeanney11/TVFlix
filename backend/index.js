// Importamos dependencias
const express = require('express');
const cors = require('cors');
const axios = require('axios');   //  Para hacer peticiones HTTP a TMDB
require('dotenv').config();       //  Para leer la API key desde .env

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());                  // Permite que el frontend (otro puerto) acceda al backend
app.use(express.json());          // Permite recibir JSON en requests

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Backend funcionando!');
});

// Ruta de saludo (ejemplo simple)
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde el backend ' });
});

// Ruta para obtener películas o series (lista o búsqueda)
app.get('/api/peliculas', async (req, res) => {
  try {
    const { query, category = "movie" } = req.query; 
    // query = texto de búsqueda (ej: batman)
    // category = "movie" o "tv"

    const type = query ? "search" : "discover"; 
    // Si hay query → busca, si no → lista populares

    const response = await axios.get(`https://api.themoviedb.org/3/${type}/${category}`, {
      params: {
        api_key: process.env.TMDB_API_KEY, //  tu clave está en .env
        language: 'es-ES',
        query: query
      }
    });

    res.json(response.data.results); //  devolvemos solo la lista de resultados
  } catch (error) {
    console.error('Error al obtener películas:', error.message);
    res.status(500).json({ error: 'No se pudieron obtener las películas' });
  }
});

// Ruta para obtener detalles de una película o serie
app.get('/api/peliculas/:id', async (req, res) => {
  try {
    const { id } = req.params;          // ID de la película o serie
    const { category = "movie" } = req.query; // "movie" o "tv"

    const response = await axios.get(`https://api.themoviedb.org/3/${category}/${id}`, {
      params: {
        api_key: process.env.TMDB_API_KEY,
        append_to_response: "videos",   //  incluye trailers y videos
        language: "es-ES"
      }
    });

    res.json(response.data); //  devolvemos todos los detalles
  } catch (error) {
    console.error('Error al obtener detalles:', error.message);
    res.status(500).json({ error: 'No se pudieron obtener los detalles' });
  }
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});



/*
express :	Framework para crear el servidor y manejar rutas
cors : Permite que tu frontend se comunique con el backend sin bloqueos
dotenv :	Carga variables secretas desde un archivo .env (como API keys)
axios :	Cliente HTTP para hacer peticiones a APIs externas
.env : Guarda variables de entorno. Es útil para no hardcodear cosas como claves de API, puertos, etc.
node index.js en la terminal: Ese comando ejecuta tu servidor. Es como prender el motor de tu backend. Cuando lo corrés, Node.js lee el archivo index.js, interpreta el código, y levanta el servidor Express que escucha en el puerto 3001.Sin eso, tu backend está “apagado” 
nodemon index.js → ejecuta tu servidor y lo reinicia automáticamente cada vez que guardás cambios en los archivos .js, .json, etc.*/
