import {Router} from 'express';
import type {Request, Response} from "express";
import feedbackControllers from '../controllers/feedbackControllers.js';

const router = Router();

router.post('/', (req: Request, res: Response) => feedbackControllers.create(req, res));
router.get('/', (req: Request, res: Response) => feedbackControllers.getAll(req, res));
export default router;