import request from 'supertest';
import { app } from '../index';

jest.mock('../lib/prismaClient', () => ({
    __esModule: true,
    default: {
        application: {
            findMany: jest.fn(),
            update: jest.fn(),
        },
    },
}));

import prisma from '../lib/prismaClient';
const mockApplication = prisma.application as jest.Mocked<typeof prisma.application>;

beforeEach(() => {
    jest.clearAllMocks();
});

describe('PUT /candidates/:id/stage', () => {
    it('debe actualizar la etapa y devolver 200', async () => {
        (mockApplication.update as jest.Mock).mockResolvedValue({
            id: 5,
            candidateId: 1,
            positionId: 2,
            currentInterviewStep: 3,
            applicationDate: new Date().toISOString(),
            notes: null,
        });

        const response = await request(app)
            .put('/candidates/1/stage')
            .send({ applicationId: 5, currentInterviewStep: 3 });

        expect(response.status).toBe(200);
        expect(response.body.data.currentInterviewStep).toBe(3);
        expect(mockApplication.update).toHaveBeenCalledWith({
            where: { id: 5 },
            data: { currentInterviewStep: 3 },
        });
    });

    it('debe devolver 400 si el ID de candidato no es válido', async () => {
        const response = await request(app)
            .put('/candidates/abc/stage')
            .send({ applicationId: 5, currentInterviewStep: 3 });

        expect(response.status).toBe(400);
    });

    it('debe devolver 400 si falta applicationId en el body', async () => {
        const response = await request(app)
            .put('/candidates/1/stage')
            .send({ currentInterviewStep: 3 });

        expect(response.status).toBe(400);
    });

    it('debe devolver 400 si falta currentInterviewStep en el body', async () => {
        const response = await request(app)
            .put('/candidates/1/stage')
            .send({ applicationId: 5 });

        expect(response.status).toBe(400);
    });

    it('debe devolver 500 si Prisma lanza un error', async () => {
        (mockApplication.update as jest.Mock).mockRejectedValue(new Error('DB error'));

        const response = await request(app)
            .put('/candidates/1/stage')
            .send({ applicationId: 5, currentInterviewStep: 3 });

        expect(response.status).toBe(500);
    });
});
