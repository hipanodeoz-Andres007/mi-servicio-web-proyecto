// 1. Importar Express (el motor del servidor)
const express = require('express');

// 2. Crear la aplicación (el camarero)
const app = express();

// 3. Elegir el puerto (la mesa)
const port = 3000;

// 4. PREPARACIÓN CLAVE: Decirle al camarero que espere recibir datos en formato JSON
// ¡Esto es necesario para el método POST!
app.use(express.json());

// 5. BASE DE DATOS Falsa (aquí guardaremos temporalmente las reservas)
let reservas = [
    { id: 101, hotel: 'Hotel Amanecer', cliente: 'Juan Pérez', fechaInicio: '2025-12-01', fechaFin: '2025-12-05' },
    { id: 102, hotel: 'Hotel Sol', cliente: 'María López', fechaInicio: '2025-12-10', fechaFin: '2025-12-12' },
];
let nextId = 103; // Contador para la próxima reserva

// --- RUTA 1: VER TODAS LAS RESERVAS (Método GET) ---
// Dirección: http://localhost:3000/api/reservas
app.get('/api/reservas', (req, res) => {
  console.log('Alguien solicitó ver todas las reservas.');
  res.json(reservas); // Envía la lista completa de reservas
});

// --- RUTA 2: VER UNA SOLA RESERVA (Método GET) ---
// Dirección: http://localhost:3000/api/reservas/101
app.get('/api/reservas/:id', (req, res) => {
  // Busca una reserva por el ID que está en la URL
  const idBuscado = parseInt(req.params.id);
  const reservaEncontrada = reservas.find(r => r.id === idBuscado);
  
  if (reservaEncontrada) {
    res.json(reservaEncontrada);
  } else {
    // Si no encuentra la reserva, responde con un error 404 (No Encontrado)
    res.status(404).send({ mensaje: 'Reserva no encontrada' });
  }
});

// --- RUTA 3: CREAR UNA NUEVA RESERVA (Método POST) ---
// Dirección: http://localhost:3000/api/reservas
app.post('/api/reservas', (req, res) => {
  // req.body contiene los datos (la nueva reserva) que el cliente nos envió
  const nuevaReservaData = req.body; 
  
  // Asignarle un ID único y la fecha de creación
  const nuevaReserva = { 
    id: nextId++, // Asigna el ID y lo aumenta para la próxima vez
    ...nuevaReservaData, // Copia el resto de los datos enviados (cliente, fechas, hotel, etc.)
    fechaCreacion: new Date().toISOString()
  };
  
  // Agregar la nueva reserva a la lista
  reservas.push(nuevaReserva);
  
  console.log('¡Nueva reserva creada!', nuevaReserva);
  
  // Responderle al cliente que la reserva fue creada con éxito (código 201)
  res.status(201).json(nuevaReserva); 
});


// 6. Iniciar el servidor
app.listen(port, () => {
  console.log(`✅ Servidor de Reservas listo en http://localhost:${port}`);
});
