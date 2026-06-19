import { useEffect } from "react";
import { getUser } from "./user/userActions";
import { getFriendRequests } from "./friend/friendActions";
import { getUserRsvps } from "./rsvp/rsvpActions";

const AppDataLoader = ({ children }) => {

    useEffect(() => {
        const helper = async () => {
            const userId = "000000000000000000000001";
            await getUser(userId);
            await getFriendRequests(userId, 'incoming');
            await getFriendRequests(userId, 'outgoing');
            await getUserRsvps(userId, 'invitation');
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;