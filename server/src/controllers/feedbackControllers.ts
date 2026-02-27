import type { Request, Response } from "express";

import feedbackService from "../services/feedbackService.js";
import { feedbackSchema } from "../validators/feedbackValidators.js";

type FeedbackServiceType = typeof feedbackService;






class FeedbackController {
   constructor(private feedbackService: FeedbackServiceType)  {}
  async create ( req: Request,res: Response) {
  // const feedback = req.body as Feedback;
  const result = feedbackSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "Invalid feedback data",
      errors: result.error.flatten(),
    });
  }
  const feedback = result.data;
   await this.feedbackService.save(feedback)
   res.status(201).json({
     message: "Feedback submitted successfully!",
     success: true,
   })
  }  

  async getAll(req: Request, res: Response) {
    const feedbacks = await this.feedbackService.getAll();
  res.status(200).json({
    success: true,
    data: feedbacks
  })
  }
}

export default new FeedbackController(feedbackService);