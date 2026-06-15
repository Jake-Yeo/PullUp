const express = require("express");
const pullUpRouter = require("../routes/pullup");

/**
 * Purpose: Associate a route to a router for each route in our application
 */
const useRoutes = function(app) {
    app.use("/pullups", pullUpRouter);
};

export default useRoutes;