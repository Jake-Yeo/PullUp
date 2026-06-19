import { useEffect } from "react";
import { getUser } from "./user/userActions";

const AppDataLoader = ({ children }) => {

    useEffect(() => {
        const helper = async () => {
            await getUser()
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;