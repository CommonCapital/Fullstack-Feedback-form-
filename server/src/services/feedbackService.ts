import { prisma, Prisma } from "../lib/prisma.js";


class FeedbackService {
    async save(feedback: Prisma.FeedbackCreateInput) {
       console.log('Saving feedback', feedback);
       await prisma.feedback.create({
        data: feedback,
       });
    }
    async getAll() {
        return await prisma.feedback.findMany({
            orderBy: {
                createdAt: 'desc',
            }
        })
    }
}

export default new FeedbackService();