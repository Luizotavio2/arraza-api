import { PrismaClient } from '../../generated/prisma/index.js';
const prisma = new PrismaClient();
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';

const seeCars = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const [cars, total] = await Promise.all([
        prisma.car.findMany({
            skip: skip,
            take: limit
        }),
        prisma.car.count()
    ]);
    
    res.status(200).json({
        data: cars,
        total,
        page,
        limit
    });
});

const searchCar = asyncHandler(async (req, res) => {
    const { placa } = req.params;
    const car = await prisma.car.findUnique({
        where: { placa }
    });

    if (!car) {
        throw new AppError('Carro não encontrado', 404);
    }

    res.status(200).json(car);
});

const createCar = asyncHandler(async (req, res) => {
    const { placa, marca, modelo, ano, cambio, cor, preco } = req.body;
    const vendedorEmail = req.user.email; // Authenticated seller email
    
    const car = await prisma.car.create({
        data: {
            placa,
            marca,
            modelo,
            ano,
            cambio,
            cor,
            preco,
            vendedorEmail
        }
    });

    res.status(201).json(car);
});

const updateCar = asyncHandler(async (req, res) => {
    const { placa } = req.params;
    const { marca, modelo, ano, cambio, cor, preco } = req.body;

    const car = await prisma.car.update({
        where: { placa },
        data: { marca, modelo, ano, cambio, cor, preco }
    });

    res.status(200).json(car);
});

const deleteCar = asyncHandler(async (req, res) => {
    const { placa } = req.params;
    
    await prisma.car.delete({
        where: { placa }
    });

    res.status(204).send();
});

const apiHealth = asyncHandler(async (req, res) => {
    res.status(200).json({
        message: 'API is running'
    });
})

export { seeCars, searchCar, createCar, updateCar, deleteCar, apiHealth };