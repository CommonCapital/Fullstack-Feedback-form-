import express from 'express';
import type {Request, Response} from 'express';
import feedbackRoutes from './routes/feedbackRoute.js'
const app = express();
const PORT = 3000;
app.use(express.json());
app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "Welcome to the feedback form API!"
    })
}
);
app.use("/api/feedback", feedbackRoutes);
app.use((req: Request, res: Response) => {
  res.status(404).type("text").send("404 Not found")
  
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
