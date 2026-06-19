// from https://www.geeksforgeeks.org/node-js/how-to-connect-express-application-to-mongodb-and-mysql/
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import useRoutes from './startup/routes.js'

const app = express()
const PORT = 4000
const mongoDBURL = process.env.MONGO_URI
const MAX_CONNECT_ATTEMPTS = 15
const CONNECT_RETRY_MS = 2000

app.use(cors())
app.use(express.json())

useRoutes(app);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: err.message })
});

async function connectMongo() {
    for (let attempt = 1; attempt <= MAX_CONNECT_ATTEMPTS; attempt += 1) {
        try {
            await mongoose.connect(mongoDBURL);
            console.log('Connection Successful');
            return;
        } catch (err) {
            console.error(`Mongo connection attempt ${attempt}/${MAX_CONNECT_ATTEMPTS} failed:`, err.message);
            if (attempt === MAX_CONNECT_ATTEMPTS) {
                throw err;
            }
            await new Promise((resolve) => setTimeout(resolve, CONNECT_RETRY_MS));
        }
    }
}

connectMongo()
    .then(() => {
        const server = app.listen(PORT, () => console.log(`Server started at port ${PORT}`))

        process.on('SIGTERM', () => {
            console.log('Received SIGTERM, server shutting down')
            server.close(() => {
                mongoose.connection.close()
                process.exit(0)
            })
        })
    })
    .catch((err) => {
        console.error('Connection Error:', err)
        process.exit(1)
    })
