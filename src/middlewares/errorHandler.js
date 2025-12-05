import { Prisma } from '../../generated/prisma/index.js';

const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Erro de parsing JSON
    if (err.type === 'entity.parse.failed' || err instanceof SyntaxError) {
        return res.status(400).json({ 
            error: 'JSON inválido. Verifique o formato do body da requisição.',
            details: 'O body deve ser um objeto JSON válido, por exemplo: {"placa": "ABC1234", "marca": "Toyota"}'
        });
    }

    // Erro do Prisma - registro não encontrado
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2025') {
            return res.status(404).json({ 
                error: 'Registro não encontrado' 
            });
        }
        
        // Erro de constraint único (ex: placa duplicada)
        if (err.code === 'P2002') {
            return res.status(409).json({ 
                error: 'Já existe um registro com esses dados' 
            });
        }
    }

    // Erro customizado (AppError)
    if (err.status) {
        return res.status(err.status).json({ 
            error: err.message 
        });
    }

    // Erro genérico
    res.status(500).json({ 
        error: 'Erro interno do servidor' 
    });

    // Erro customizado (AppError)
if(err.status) {
    const response = { error: err.message };
    if (err.details) {
        response.details = err.details;
    }
    return res.status(err.status).json(response);
}
};



export default errorHandler;

