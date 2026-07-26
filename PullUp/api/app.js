import express from 'express';
import cors from 'cors';
import useRoutes from './startup/routes.js';

export function createApp() {
    const app = express();

    app.disable('x-powered-by'); 
    app.use(cors());
    app.use(express.json());

    useRoutes(app);

    app.use((err, req, res, next) => {
        console.error(err);
        res.status(500).json({ error: err.message });
    });

    return app;
}

export default createApp;
