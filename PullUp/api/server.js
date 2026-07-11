// from https://www.geeksforgeeks.org/node-js/how-to-connect-express-application-to-mongodb-and-mysql/
import mongoose from 'mongoose';
import { createApp } from './app.js';

const app = createApp();
const PORT = 4000;
const mongoDBURL = process.env.MONGO_URI;

mongoose.connect(mongoDBURL)
    .then(() => {
        console.log('Connection Successful');
        const server = app.listen(PORT, () => console.log(`Server started at port ${PORT}`));

        process.on('SIGTERM', () => {
            console.log('Received SIGTERM, server shutting down');
            server.close(() => {
                mongoose.connection.close();
                process.exit(0);
            });
        });
    })
    .catch((err) => console.error('Connection Error:', err));
