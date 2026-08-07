import { useEffect, useState } from "react";
import { getUserViaAuthId } from "./user/userActions";
import { getFriends, getFriendRequests } from "./friend/friendActions";
import { getSocialCircles } from "./socialcircle/socialCircleActions";
import { getUserRsvps } from "./rsvp/rsvpActions";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "../components/toast/ToastProvider";
import { useNavigate, useLocation } from "react-router-dom";

const AppDataLoader = ({ children }: any) => {
    const { isAuthenticated, isLoading, user: auth0User } = useAuth();

    const { showToast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    const [isDataLoaded, setIsDataLoaded] = useState(false);

    useEffect(() => {
        const helper = async () => {
            try {
                const data = await getUserViaAuthId(auth0User?.sub);

                if (data?.exists === false) {
                    setIsDataLoaded(true);
                    navigate("/onboarding");
                    return;
                }

                if (data?.exists === true && data.user) {
                    const userId = data.user._id;

                    await Promise.all([
                        getFriends(userId),
                        getSocialCircles(userId),
                        getFriendRequests(userId, 'incoming'),
                        getFriendRequests(userId, 'outgoing'),
                        getUserRsvps(userId, 'invitation'),
                        getUserRsvps(userId, 'upcoming'),
                        getUserRsvps(userId, 'hosted'),
                    ]);

                    setIsDataLoaded(true);
                } else {
                    showToast({
                        message: 'Authentication failed. Please try again.',
                        variant: 'error',
                        autoDismiss: true,
                    })
                }

            } catch (error) {
                console.error(error);
                showToast({
                    message: 'Authentication failed. Please try again.',
                    variant: 'error',
                    autoDismiss: true,
                })
            }
        };

        if (isAuthenticated && !isLoading && auth0User?.sub) {
            helper();
        } else if (!isLoading && !isAuthenticated) {
            setIsDataLoaded(true);
        }
    }, [isLoading, isAuthenticated, auth0User, navigate]);

    if (isLoading || (!isDataLoaded && location.pathname !== "/onboarding" && location.pathname !== "/auth")) {
        return <div>Loading user context...</div>;
    }

    return children;
};

export default AppDataLoader;
