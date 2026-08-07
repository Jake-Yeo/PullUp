import express from 'express';
import cors from 'cors';
import useRoutes from './startup/routes.js';
import { configureSessionAuth } from './middleware/sessionAuth.js';

export function createApp() {
    const app = express();

    app.disable('x-powered-by'); 
    app.use(cors({
        origin: process.env.FRONTEND_BASE_URL || 'http://localhost:5173',
        credentials: true,
    }));
    app.use(express.json());

    configureSessionAuth(app);

    useRoutes(app);

    app.use((err, req, res, next) => {
        console.error(err);
        res.status(500).json({ error: err.message });
    });

    return app;
}

export default createApp;
