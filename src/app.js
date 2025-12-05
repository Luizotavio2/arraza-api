import express from 'express';
import 'dotenv/config';
import errorHandler from './middlewares/errorHandler.js';
import validate from './middlewares/validate.js';
import { carSchema } from './validators/carValidator.js';
import { seeCars, searchCar, createCar, updateCar, deleteCar } from './controllers/carController.js';

const app = express();
app.use(express.json());

//main route
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API de Carros - Documentação' });
});

//aplication CRUD
app.get('/cars', seeCars);
app.get('/cars/:placa', searchCar);
app.post('/cars', validate(carSchema), createCar);
app.put('/cars/:placa', validate(carSchema), updateCar);
app.delete('/cars/:placa', deleteCar);

//not found routes
app.use((req, res, next) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});
app.use(errorHandler);

export default app;