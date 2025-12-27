import { describe, it, expect } from '@jest/globals';
import { carSchema } from '../validators/carValidator.js';
import { userSchema, loginSchema } from '../validators/userValidator.js';

describe('Validators', () => {
    describe('carSchema', () => {
        it('should validate valid car data', () => {
            const validCar = {
                placa: 'ABC1234',
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'Automático',
                cor: 'Branco',
                preco: 120000,
            };

            const result = carSchema.safeParse(validCar);
            expect(result.success).toBe(true);
        });

        it('should reject invalid placa format', () => {
            const invalidCar = {
                placa: 'ABC12', // Too short
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'Automático',
                cor: 'Branco',
                preco: 120000,
            };

            const result = carSchema.safeParse(invalidCar);
            expect(result.success).toBe(false);
        });

        it('should reject invalid cambio value', () => {
            const invalidCar = {
                placa: 'ABC1234',
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'CVT', // Invalid
                cor: 'Branco',
                preco: 120000,
            };

            const result = carSchema.safeParse(invalidCar);
            expect(result.success).toBe(false);
        });

        it('should reject negative preco', () => {
            const invalidCar = {
                placa: 'ABC1234',
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'Automático',
                cor: 'Branco',
                preco: -1000, // Negative
            };

            const result = carSchema.safeParse(invalidCar);
            expect(result.success).toBe(false);
        });

        it('should transform placa to uppercase', () => {
            const car = {
                placa: 'abc1234',
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'Automático',
                cor: 'Branco',
                preco: 120000,
            };

            const result = carSchema.parse(car);
            expect(result.placa).toBe('ABC1234');
        });

        it('should accept Mercosul plate format', () => {
            const car = {
                placa: 'ABC1D23',
                marca: 'Toyota',
                modelo: 'Corolla',
                ano: 2024,
                cambio: 'Automático',
                cor: 'Branco',
                preco: 120000,
            };

            const result = carSchema.safeParse(car);
            expect(result.success).toBe(true);
        });
    });

    describe('userSchema', () => {
        it('should validate valid user data', () => {
            const validUser = {
                email: 'test@example.com',
                name: 'Test User',
                password: 'password123',
                role: 'VENDEDOR',
            };

            const result = userSchema.safeParse(validUser);
            expect(result.success).toBe(true);
        });

        it('should reject invalid email', () => {
            const invalidUser = {
                email: 'invalid-email',
                name: 'Test User',
                password: 'password123',
            };

            const result = userSchema.safeParse(invalidUser);
            expect(result.success).toBe(false);
        });

        it('should reject short password', () => {
            const invalidUser = {
                email: 'test@example.com',
                name: 'Test User',
                password: '123', // Too short
            };

            const result = userSchema.safeParse(invalidUser);
            expect(result.success).toBe(false);
        });

        it('should accept user without role (defaults to CLIENTE)', () => {
            const user = {
                email: 'test@example.com',
                name: 'Test User',
                password: 'password123',
            };

            const result = userSchema.safeParse(user);
            expect(result.success).toBe(true);
        });
    });

    describe('loginSchema', () => {
        it('should validate valid login data', () => {
            const validLogin = {
                email: 'test@example.com',
                password: 'password123',
            };

            const result = loginSchema.safeParse(validLogin);
            expect(result.success).toBe(true);
        });

        it('should reject empty password', () => {
            const invalidLogin = {
                email: 'test@example.com',
                password: '',
            };

            const result = loginSchema.safeParse(invalidLogin);
            expect(result.success).toBe(false);
        });

        it('should reject invalid email format', () => {
            const invalidLogin = {
                email: 'not-an-email',
                password: 'password123',
            };

            const result = loginSchema.safeParse(invalidLogin);
            expect(result.success).toBe(false);
        });
    });
});
