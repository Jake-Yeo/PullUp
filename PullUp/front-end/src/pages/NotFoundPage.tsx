import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: 'center', padding: '50px 20px' }}>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Button
                onClick={() => navigate('/')}
                type="submit"
                variant="contained"
            >
                Back to Home
            </Button>
        </div>
    );
};

export default NotFoundPage;