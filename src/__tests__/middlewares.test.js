import { describe, it, expect } from '@jest/globals';
import AppError from '../utils/AppError.js';

describe('AppError', () => {
    it('should create error with message and status', () => {
        const error = new AppError('Test error', 400);
        
        expect(error.message).toBe('Test error');
        expect(error.status).toBe(400);
        expect(error.name).toBe('AppError');
    });

    it('should default status to 500', () => {
        const error = new AppError('Test error');
        
        expect(error.status).toBe(500);
    });

    it('should support details', () => {
        const details = [{ field: 'email', message: 'Invalid email' }];
        const error = new AppError('Validation error', 400, details);
        
        expect(error.details).toEqual(details);
    });
});

