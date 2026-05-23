import prisma from '../../lib/prismaClient';

export const getCandidatesByPosition = async (positionId: number) => {
    const applications = await prisma.application.findMany({
        where: { positionId },
        include: {
            candidate: {
                select: { firstName: true, lastName: true },
            },
            interviewStep: {
                select: { name: true },
            },
            interviews: {
                select: { score: true },
            },
        },
    });

    return applications.map(app => {
        const validScores = app.interviews
            .map(i => i.score)
            .filter((s): s is number => s !== null);

        const averageScore =
            validScores.length > 0
                ? validScores.reduce((a, b) => a + b, 0) / validScores.length
                : null;

        return {
            candidateId: app.candidateId,
            fullName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: app.interviewStep.name,
            averageScore,
        };
    });
};

export const updateApplicationStage = async (
    applicationId: number,
    currentInterviewStep: number
) => {
    return prisma.application.update({
        where: { id: applicationId },
        data: { currentInterviewStep },
    });
};
