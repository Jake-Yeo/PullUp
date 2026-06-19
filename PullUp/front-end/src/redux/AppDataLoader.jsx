import { useEffect } from "react";
import { setUpUserTestData } from "./user/userActions";

const AppDataLoader = ({ children }) => {

    useEffect(() => {
        const helper = async () => {
            console.log(await setUpUserTestData())
        }
        helper();
    }, [])

    return children;
}

export default AppDataLoader;