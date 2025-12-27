import { Prisma } from '../../generated/prisma/index.js';

const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
        return res.status(400).json({ 
            error: 'JSON inválido. Verifique o formato do body da requisição.',
            details: 'O body deve ser um objeto JSON válido, por exemplo: {"placa": "ABC1234", "marca": "Toyota"}'
        });
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2025') {
            return res.status(404).json({ 
                error: 'Registro não encontrado' 
            });
        }
        
        if (err.code === 'P2002') {
            return res.status(409).json({ 
                error: 'Já existe um registro com esses dados' 
            });
        }
    }
    // Custom error (AppError)
    if (err.status) {
        const response = { error: err.message };
        if (err.details) {
            response.details = err.details;
        }
        return res.status(err.status).json(response);
    }

    // Generic error
    res.status(500).json({ 
        error: 'Erro interno do servidor' 
    });
};



export default errorHandler;

