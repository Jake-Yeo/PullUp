import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../../app.js';
import { seedDatabase } from './seed.js';

let mongoServer;
let app;
let setupPromise = null;
// Prevent duplicate after() hooks when multiple test files call setupIntegrationTests().
let teardownRegistered = false;

async function runSetup() {
    mongoServer = await MongoMemoryServer.create();
    process.env.MONGO_URI = mongoServer.getUri();

    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    await mongoose.connect(process.env.MONGO_URI);

    app = createApp();
}

async function ensureSetup() {
    if (!setupPromise) {
        setupPromise = runSetup();
    }
    await setupPromise;
}

export function getTestApp() {
    if (!app) {
        throw new Error('Integration tests not initialized — call setupIntegrationTests() first');
    }
    return app;
}

export function setupIntegrationTests() {
    before(async function () {
        this.timeout(30000);
        await ensureSetup();
    });

    beforeEach(async () => {
        await ensureSetup();
        await seedDatabase();
    });

    if (!teardownRegistered) {
        teardownRegistered = true;
        after(async () => {
            if (mongoose.connection.readyState !== 0) {
                await mongoose.disconnect();
            }
            if (mongoServer) {
                await mongoServer.stop();
            }
        });
    }
}
