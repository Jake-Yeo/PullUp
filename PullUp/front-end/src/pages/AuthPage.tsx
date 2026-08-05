import { useAuth } from '../auth/AuthContext';
import { Box, Button, Typography, Container, Paper } from '@mui/material';
import './AuthPage.css';
import { Navigate } from 'react-router-dom';

export default function AuthPage() {
    const { loginWithRedirect, isAuthenticated, isLoading, } = useAuth();

    if (isLoading) {
        return <div>Loading authentication...</div>;
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return (
        <Container component="main" maxWidth="sm" className="auth-container">
            <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography component="h1" variant="h4" gutterBottom>
                    Welcome to PullUp
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
                    Log in or sign up to get started!
                </Typography>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={() => loginWithRedirect({ authorizationParams: { prompt: 'login' } })}
                    >
                        Log In
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        color="primary"
                        size="large"
                        onClick={() => loginWithRedirect({ authorizationParams: { screen_hint: 'signup', prompt: 'login' } })}
                    >
                        Sign Up
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
