import { useEffect } from "react";
import { getUser } from "./user/userActions";

const AppDataLoader = ({ children }) => {

    useEffect(() => {
        const helper = async () => {
            await getUser("000000000000000000000001")
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;