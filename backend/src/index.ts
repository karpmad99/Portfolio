import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.get('/api/health', (_req: Request, res: Response) => {
	res.json({ status: 'ok' });
});

app.get('/api/hello', (_req: Request, res: Response) => {
	res.json({ message: 'Hello from API' });
});

app.listen(PORT, () => {
	// eslint-disable-next-line no-console
	console.log(`[backend] listening on http://localhost:${PORT}`);
});


