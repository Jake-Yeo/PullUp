import { useEffect } from "react";
import { setupMockCurrentUser } from "./user/userActions";

const AppDataLoader = ({ children }) => {

    useEffect(() => {
        const helper = async () => {
            await setupMockCurrentUser()
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;