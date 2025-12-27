import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const authenticate = asyncHandler(async (req, res, next) => {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError('Token não fornecido', 401);
    }

    const token = authHeader.substring(7); // Remove "Bearer "

    try {
        // Verify and decode token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret-key');

        // Add user data to request
        req.user = {
            email: decoded.email,
            role: decoded.role
        };

        next();
    } catch (error) {
        throw new AppError('Token inválido ou expirado', 401);
    }
});

// Middleware to check if user is admin
export const isAdmin = asyncHandler(async (req, res, next) => {
    if (req.user.role !== 'ADMIN') {
        throw new AppError('Acesso negado. Apenas administradores.', 403);
    }
    next();
});

// Middleware to check if user is seller
export const isVendedor = asyncHandler(async (req, res, next) => {
    if (req.user.role !== 'VENDEDOR' && req.user.role !== 'ADMIN') {
        throw new AppError('Acesso negado. Apenas vendedores.', 403);
    }
    next();
});

