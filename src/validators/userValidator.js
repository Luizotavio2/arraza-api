import { z } from 'zod';

export const userSchema = z.object({
    email: z.string().email(),
    name: z.string().min(3).max(20),
    password: z.string().min(8).max(20),
    role: z.enum(['VENDEDOR', 'ADMIN', 'CLIENTE']).optional(),
});

export const loginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
});