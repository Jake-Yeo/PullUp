import { auth } from 'express-openid-connect';

export const configureSessionAuth = (app) => {
    if (process.env.NODE_ENV === 'test') return;

    const frontendBaseUrl = process.env.FRONTEND_BASE_URL || 'http://localhost:5173';

    app.use(auth({
        authRequired: false,
        auth0Logout: true,
        secret: process.env.SESSION_SECRET,
        baseURL: process.env.APP_BASE_URL,
        clientID: process.env.AUTH0_CLIENT_ID,
        clientSecret: process.env.AUTH0_CLIENT_SECRET,
        issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
        routes: {
            login: false,
            callback: '/auth/callback',
            logout: '/auth/logout',
            postLogoutRedirect: frontendBaseUrl,
        },
        authorizationParams: {
            response_type: 'code',
            scope: 'openid profile email',
        },
        session: {
            rolling: true,
            rollingDuration: 24 * 60 * 60,
            absoluteDuration: 7 * 24 * 60 * 60,
            cookie: {
                httpOnly: true,
                sameSite: 'Lax',
                secure: process.env.NODE_ENV === 'production',
            },
        },
    }));

    app.get('/auth/login', (_req, res) => {
        return res.oidc.login({ returnTo: frontendBaseUrl });
    });

    app.get('/auth/session', (req, res) => {
        if (!req.oidc?.isAuthenticated()) {
            return res.status(401).json({ authenticated: false });
        }

        return res.json({ authenticated: true, user: req.oidc.user });
    });

    app.get('/auth/status', (req, res) => {
        if (!req.oidc?.isAuthenticated()) {
            return res.json({ authenticated: false });
        }

        return res.json({ authenticated: true, user: req.oidc.user });
    });

    app.get('/auth/signup', (req, res) => {
        return res.oidc.login({
            returnTo: frontendBaseUrl,
            authorizationParams: { screen_hint: 'signup', prompt: 'login' },
        });
    });
};
