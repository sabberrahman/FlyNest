import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'School Management API',
      version: '1.0.0',
      description: 'API documentation for the School Management System',
    },
    servers: [
      {
        url: 'https://devsnest-sabbir.onrender.com',
        description: 'Local server',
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
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/index.ts', './src/interfaces/http/controllers/*.ts', './src/application/dtos/*.ts'], // Path to the API docs
};

export const specs = swaggerJsdoc(options);
