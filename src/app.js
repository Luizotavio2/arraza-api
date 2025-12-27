import express from 'express';
import 'dotenv/config';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';
import errorHandler from './middlewares/errorHandler.js';
import validate from './middlewares/validate.js';
import { authenticate, isAdmin, isVendedor } from './middlewares/auth.js';
import { carSchema } from './validators/carValidator.js';
import { userSchema, loginSchema } from './validators/userValidator.js';
import { seeCars, searchCar, createCar, updateCar, deleteCar, apiHealth } from './controllers/carController.js';
import { createUser, loginUser, getUser, updateUser, deleteUser, getAllUsers } from './controllers/userController.js';

const app = express();
app.use(express.json());

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Main route
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API de Carros - Documentação' });
});

// Health check
app.get('/health', apiHealth);

// PUBLIC ROUTES

// Authentication routes
app.post('/auth/register', validate(userSchema), createUser);
app.post('/auth/login', validate(loginSchema), loginUser);

// PROTECTED ROUTES

// User routes (requires authentication)
app.get('/users/me', authenticate, getUser);
app.put('/users/me', authenticate, updateUser);
app.delete('/users/me', authenticate, deleteUser);

// List all users (admin only)
app.get('/users', authenticate, isAdmin, getAllUsers);

// Car routes (public read, protected write)
app.get('/cars', seeCars);
app.get('/cars/:placa', searchCar);

// Create/update/delete cars (sellers only)
app.post('/cars', authenticate, isVendedor, validate(carSchema), createCar);
app.put('/cars/:placa', authenticate, isVendedor, validate(carSchema), updateCar);
app.delete('/cars/:placa', authenticate, isVendedor, deleteCar);

// FINAL MIDDLEWARES

// 404 handler
app.use((req, res, next) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;