import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Cars API',
            version: '1.0.0',
            description: 'RESTful API for car management with authentication and role-based access control',
            contact: {
                name: 'API Support',
            },
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3001}`,
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                Car: {
                    type: 'object',
                    required: ['placa', 'marca', 'modelo', 'ano', 'cambio', 'cor', 'preco'],
                    properties: {
                        placa: {
                            type: 'string',
                            minLength: 7,
                            maxLength: 7,
                            pattern: '^[A-Z]{3}[0-9]{4}|[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$',
                            example: 'ABC1234',
                            description: 'Car license plate (Brazilian format)',
                        },
                        marca: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 20,
                            example: 'Toyota',
                        },
                        modelo: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 20,
                            example: 'Corolla',
                        },
                        ano: {
                            type: 'integer',
                            minimum: 1900,
                            maximum: 2024,
                            example: 2024,
                        },
                        cambio: {
                            type: 'string',
                            enum: ['Manual', 'Automático'],
                            example: 'Automático',
                        },
                        cor: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 20,
                            example: 'Branco',
                        },
                        preco: {
                            type: 'number',
                            minimum: 0,
                            example: 120000,
                        },
                        vendedorEmail: {
                            type: 'string',
                            format: 'email',
                            example: 'seller@example.com',
                        },
                        postadoEm: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                User: {
                    type: 'object',
                    required: ['email', 'name', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'user@example.com',
                        },
                        name: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 20,
                            example: 'John Doe',
                        },
                        password: {
                            type: 'string',
                            minLength: 8,
                            maxLength: 20,
                            example: 'password123',
                        },
                        role: {
                            type: 'string',
                            enum: ['VENDEDOR', 'ADMIN', 'CLIENTE'],
                            default: 'CLIENTE',
                            example: 'VENDEDOR',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'user@example.com',
                        },
                        password: {
                            type: 'string',
                            example: 'password123',
                        },
                    },
                },
                LoginResponse: {
                    type: 'object',
                    properties: {
                        token: {
                            type: 'string',
                            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                        },
                        user: {
                            type: 'object',
                            properties: {
                                email: { type: 'string' },
                                name: { type: 'string' },
                                role: { type: 'string' },
                            },
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        error: {
                            type: 'string',
                            example: 'Error message',
                        },
                        details: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    field: { type: 'string' },
                                    message: { type: 'string' },
                                },
                            },
                        },
                    },
                },
                PaginatedCars: {
                    type: 'object',
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/Car' },
                        },
                        total: {
                            type: 'integer',
                            example: 50,
                        },
                        page: {
                            type: 'integer',
                            example: 1,
                        },
                        limit: {
                            type: 'integer',
                            example: 10,
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: 'Authentication',
                description: 'User authentication endpoints',
            },
            {
                name: 'Users',
                description: 'User management endpoints',
            },
            {
                name: 'Cars',
                description: 'Car management endpoints',
            },
            {
                name: 'Health',
                description: 'Health check endpoint',
            },
        ],
        paths: {
            '/': {
                get: {
                    tags: ['Health'],
                    summary: 'API documentation',
                    responses: {
                        200: {
                            description: 'API information',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string' },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/health': {
                get: {
                    tags: ['Health'],
                    summary: 'Health check',
                    responses: {
                        200: {
                            description: 'API is running',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            message: { type: 'string', example: 'API is running' },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
            '/auth/register': {
                post: {
                    tags: ['Authentication'],
                    summary: 'Register a new user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: 'User created successfully',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/User' },
                                },
                            },
                        },
                        400: {
                            description: 'Validation error',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                        409: {
                            description: 'Email already registered',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
            },
            '/auth/login': {
                post: {
                    tags: ['Authentication'],
                    summary: 'Login user',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/LoginRequest' },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: 'Login successful',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/LoginResponse' },
                                },
                            },
                        },
                        401: {
                            description: 'Invalid credentials',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
            },
            '/users/me': {
                get: {
                    tags: ['Users'],
                    summary: 'Get current user',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: {
                            description: 'User data',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/User' },
                                },
                            },
                        },
                        401: {
                            description: 'Unauthorized',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
                put: {
                    tags: ['Users'],
                    summary: 'Update current user',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        name: { type: 'string', minLength: 3, maxLength: 20 },
                                        role: { type: 'string', enum: ['VENDEDOR', 'ADMIN', 'CLIENTE'] },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: 'User updated',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/User' },
                                },
                            },
                        },
                        403: {
                            description: 'Forbidden - Only admins can change roles',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
                delete: {
                    tags: ['Users'],
                    summary: 'Delete current user',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        204: {
                            description: 'User deleted',
                        },
                    },
                },
            },
            '/users': {
                get: {
                    tags: ['Users'],
                    summary: 'List all users (admin only)',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: 'page',
                            in: 'query',
                            schema: { type: 'integer', default: 1 },
                        },
                        {
                            name: 'limit',
                            in: 'query',
                            schema: { type: 'integer', default: 10 },
                        },
                    ],
                    responses: {
                        200: {
                            description: 'List of users',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            data: {
                                                type: 'array',
                                                items: { $ref: '#/components/schemas/User' },
                                            },
                                            total: { type: 'integer' },
                                            page: { type: 'integer' },
                                            limit: { type: 'integer' },
                                        },
                                    },
                                },
                            },
                        },
                        403: {
                            description: 'Forbidden - Admin only',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
            },
            '/cars': {
                get: {
                    tags: ['Cars'],
                    summary: 'List all cars with pagination',
                    parameters: [
                        {
                            name: 'page',
                            in: 'query',
                            schema: { type: 'integer', default: 1 },
                        },
                        {
                            name: 'limit',
                            in: 'query',
                            schema: { type: 'integer', default: 10 },
                        },
                    ],
                    responses: {
                        200: {
                            description: 'Paginated list of cars',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/PaginatedCars' },
                                },
                            },
                        },
                    },
                },
                post: {
                    tags: ['Cars'],
                    summary: 'Create a new car (seller only)',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Car' },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: 'Car created',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Car' },
                                },
                            },
                        },
                        400: {
                            description: 'Validation error',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                        401: {
                            description: 'Unauthorized',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                        403: {
                            description: 'Forbidden - Seller only',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
            },
            '/cars/{placa}': {
                get: {
                    tags: ['Cars'],
                    summary: 'Get car by license plate',
                    parameters: [
                        {
                            name: 'placa',
                            in: 'path',
                            required: true,
                            schema: { type: 'string' },
                            example: 'ABC1234',
                        },
                    ],
                    responses: {
                        200: {
                            description: 'Car found',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Car' },
                                },
                            },
                        },
                        404: {
                            description: 'Car not found',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
                put: {
                    tags: ['Cars'],
                    summary: 'Update car (seller only)',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: 'placa',
                            in: 'path',
                            required: true,
                            schema: { type: 'string' },
                            example: 'ABC1234',
                        },
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Car' },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: 'Car updated',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Car' },
                                },
                            },
                        },
                        404: {
                            description: 'Car not found',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
                delete: {
                    tags: ['Cars'],
                    summary: 'Delete car (seller only)',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            name: 'placa',
                            in: 'path',
                            required: true,
                            schema: { type: 'string' },
                            example: 'ABC1234',
                        },
                    ],
                    responses: {
                        204: {
                            description: 'Car deleted',
                        },
                        404: {
                            description: 'Car not found',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/Error' },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/app.js'],
};

export const swaggerSpec = swaggerJsdoc(options);

