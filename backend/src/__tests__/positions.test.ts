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

describe('GET /positions/:id/candidates', () => {
    it('debe devolver 200 con la lista de candidatos para una posición válida', async () => {
        (mockApplication.findMany as jest.Mock).mockResolvedValue([
            {
                candidateId: 1,
                candidate: { firstName: 'Ana', lastName: 'García' },
                interviewStep: { name: 'Entrevista Técnica' },
                interviews: [{ score: 8 }, { score: 6 }],
            },
        ]);

        const response = await request(app).get('/positions/1/candidates');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([
            {
                candidateId: 1,
                fullName: 'Ana García',
                currentInterviewStep: 'Entrevista Técnica',
                averageScore: 7,
            },
        ]);
    });

    it('debe devolver 400 si el ID de posición no es un número', async () => {
        const response = await request(app).get('/positions/abc/candidates');
        expect(response.status).toBe(400);
    });

    it('debe devolver 200 con array vacío si no hay candidatos', async () => {
        (mockApplication.findMany as jest.Mock).mockResolvedValue([]);

        const response = await request(app).get('/positions/999/candidates');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    it('debe calcular averageScore como null si no hay puntuaciones', async () => {
        (mockApplication.findMany as jest.Mock).mockResolvedValue([
            {
                candidateId: 2,
                candidate: { firstName: 'Luis', lastName: 'Pérez' },
                interviewStep: { name: 'RRHH' },
                interviews: [{ score: null }],
            },
        ]);

        const response = await request(app).get('/positions/1/candidates');

        expect(response.status).toBe(200);
        expect(response.body[0].averageScore).toBeNull();
    });

    it('debe ignorar entrevistas sin score al calcular la media', async () => {
        (mockApplication.findMany as jest.Mock).mockResolvedValue([
            {
                candidateId: 3,
                candidate: { firstName: 'María', lastName: 'López' },
                interviewStep: { name: 'Final' },
                interviews: [{ score: 9 }, { score: null }, { score: 7 }],
            },
        ]);

        const response = await request(app).get('/positions/1/candidates');

        expect(response.status).toBe(200);
        expect(response.body[0].averageScore).toBe(8);
    });

    it('debe devolver 500 si Prisma lanza un error', async () => {
        (mockApplication.findMany as jest.Mock).mockRejectedValue(new Error('DB error'));

        const response = await request(app).get('/positions/1/candidates');

        expect(response.status).toBe(500);
    });
});
