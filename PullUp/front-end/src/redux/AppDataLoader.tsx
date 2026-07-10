import { useEffect } from "react";
import { getUserViaAuthId } from "./user/userActions";
import { getFriends, getFriendRequests } from "./friend/friendActions";
import { getSocialCircles } from "./socialcircle/socialCircleActions";
import { getUserRsvps } from "./rsvp/rsvpActions";
import { useAuth0 } from "@auth0/auth0-react";
import { useToast } from "../components/toast/ToastProvider";
import { useNavigate } from "react-router-dom";

const AppDataLoader = ({ children }: any) => {
    const { isAuthenticated, isLoading, user: auth0User } = useAuth0();
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const helper = async () => {
            try {
                const data = await getUserViaAuthId(auth0User?.sub);

                if (data?.exists === false) {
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
                } else {
                    showToast("Authentication failed Please try again.");
                }

            } catch (error) {
                console.error(error);
                showToast("Error authenticating, please try again.");
            }
        };

        if (isAuthenticated && !isLoading && auth0User?.sub) {
            helper();
        }
    }, [isLoading, isAuthenticated, auth0User, navigate]);

    if (isLoading) {
        return <div>Loading authentication session...</div>;
    }

    return children;
};

export default AppDataLoader;