import { PrismaClient } from '../../generated/prisma/index.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const createUser = asyncHandler(async (req, res) => {
    const { email, name, password, role } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new AppError('Email já cadastrado', 409);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
        data: {
            email,
            name,
            password: hashedPassword,
            role: role || 'CLIENTE'
        },
        select: {
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true
        }
    });

    res.status(201).json(user);
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        throw new AppError('Email ou senha inválidos', 401);
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new AppError('Email ou senha inválidos', 401);
    }

    // Generate JWT token
    const token = jwt.sign(
        { email: user.email, role: user.role },
        process.env.JWT_SECRET || 'secret-key',
        { expiresIn: '24h' }
    );

    res.status(200).json({
        token,
        user: {
            email: user.email,
            name: user.name,
            role: user.role
        }
    });
});

const getUser = asyncHandler(async (req, res) => {
    // req.user comes from authentication middleware
    const user = await prisma.user.findUnique({
        where: { email: req.user.email },
        select: {
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true
        }
    });

    if (!user) {
        throw new AppError('Usuário não encontrado', 404);
    }

    res.status(200).json(user);
});

const updateUser = asyncHandler(async (req, res) => {
    const { name, role } = req.body;
    const userEmail = req.user.email;

    // If trying to change role, check if user is admin
    if (role && req.user.role !== 'ADMIN') {
        throw new AppError('Apenas administradores podem alterar roles', 403);
    }

    const updatedUser = await prisma.user.update({
        where: { email: userEmail },
        data: {
            ...(name && { name }),
            ...(role && { role })
        },
        select: {
            email: true,
            name: true,
            role: true,
            createdAt: true,
            updatedAt: true
        }
    });

    res.status(200).json(updatedUser);
});

const deleteUser = asyncHandler(async (req, res) => {
    const userEmail = req.user.email;

    await prisma.user.delete({
        where: { email: userEmail }
    });

    res.status(204).send();
});

const getAllUsers = asyncHandler(async (req, res) => {
    // Only admins can list all users
    if (req.user.role !== 'ADMIN') {
        throw new AppError('Acesso negado', 403);
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            skip,
            take: limit,
            select: {
                email: true,
                name: true,
                role: true,
                createdAt: true,
                updatedAt: true
            },
            orderBy: { createdAt: 'desc' }
        }),
        prisma.user.count()
    ]);

    res.status(200).json({
        data: users,
        total,
        page,
        limit
    });
});

export { createUser, loginUser, getUser, updateUser, deleteUser, getAllUsers };