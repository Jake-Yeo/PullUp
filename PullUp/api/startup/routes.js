import pullUpRouter from '../routes/pullup.js';
import userRouter from '../routes/user.js';

/**
 * Purpose: Associate a route to a router for each route in our application
 */
const useRoutes = function(app) {
    app.use("/pullups", pullUpRouter);
    app.use("/users", userRouter);
};

export default useRoutes;