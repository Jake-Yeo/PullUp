import { useEffect } from "react";
import { getUser } from "./user/userActions";
import { getFriends, getFriendRequests } from "./friend/friendActions";
import { getSocialCircles } from "./socialcircle/socialCircleActions";
import { getUserRsvps } from "./rsvp/rsvpActions";

const AppDataLoader = ({ children } : any) => {

    useEffect(() => {
        const helper = async () => {
            const userId = "000000000000000000000001";
            await getUser(userId);
            await Promise.all([
                getFriends(userId),
                getSocialCircles(userId),
                getFriendRequests(userId, 'incoming'),
                getFriendRequests(userId, 'outgoing'),
                getUserRsvps(userId, 'invitation'),
                getUserRsvps(userId, 'upcoming'),
                getUserRsvps(userId, 'hosted'),
            ]);
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;