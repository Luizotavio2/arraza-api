import { z } from 'zod';

export const carSchema = z.object({
    placa: z.string()
    .min(7)
    .max(7)
    .regex(/^(?:[A-Z]{3}[0-9]{4}|[A-Z]{3}[0-9][A-Z0-9][0-9]{2})$/i, 'A placa deve ser no formato LLLNNNN ou LLLNLNN')
    .transform(val => val.toUpperCase()),
    marca: z.string().min(3).max(20),
    modelo: z.string().min(3).max(20),
    ano: z.number().min(1900).max(new Date().getFullYear()),
    cambio: z.enum(['Manual', 'Automático']),
    cor: z.string().min(3).max(20),
    preco: z.number().min(0),
})