import AppError from '../utils/AppError.js';

const validate = (schema) => async (req, res, next) => {
    try {
        await schema.parseAsync(req.body);
        next();
    } catch (err) {
        if (err.errors) {
            const details = err.errors.map(e => ({
                field: e.path.join('.'),
                message: e.message
            }));
            return next(new AppError('Dados inválidos', 400, details));
        }
        next(new AppError(err.message || 'Erro ao validar os dados', 400));
    }
};

export default validate;