const express = require("express");
const pullUpRouter = require("../routes/pullup");
const userRouter = require("../routes/user")

/**
 * Purpose: Associate a route to a router for each route in our application
 */
const useRoutes = function(app) {
    app.use("/pullups", pullUpRouter);
    app.use("/users", userRouter);
};

module.exports = useRoutes;