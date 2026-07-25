import { useEffect, useState } from "react";
import { getUserViaAuthId } from "./user/userActions";
import { getFriends, getFriendRequests } from "./friend/friendActions";
import { getSocialCircles } from "./socialcircle/socialCircleActions";
import { getUserRsvps } from "./rsvp/rsvpActions";
import { useAuth0 } from "@auth0/auth0-react";
import { useToast } from "../components/toast/ToastProvider";
import { useNavigate, useLocation } from "react-router-dom";
import { setIdTokenGetter } from "../api/secureFetch";
import { doesAuthIdExist } from "../api/users";

const AppDataLoader = ({ children }: any) => {
    const { isAuthenticated, isLoading, user: auth0User, getIdTokenClaims, logout } = useAuth0();

    const { showToast } = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    const [isDataLoaded, setIsDataLoaded] = useState(false);

    useEffect(() => {
        if (!isLoading) {
            setIdTokenGetter(getIdTokenClaims);
        }
    }, [isLoading, getIdTokenClaims]);

    useEffect(() => {
        const helper = async () => {
            try {
                const claims = await getIdTokenClaims();
                if (claims?.exp && claims.exp * 1000 < Date.now()) {

                    showToast("Your session has expired. Logging out...");
                    logout({ logoutParams: { returnTo: window.location.origin } });
                    return;
                }

                const existsData = await doesAuthIdExist(auth0User?.sub);

                if (existsData?.exists === false) {
                    setIsDataLoaded(true);
                    navigate("/onboarding");
                    return;
                }

                const userData = await getUserViaAuthId(auth0User?.sub);

                if (userData?.exists === true && userData.user) {
                    const userId = userData.user._id;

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