// from https://www.geeksforgeeks.org/node-js/how-to-connect-express-application-to-mongodb-and-mysql/
const express = require("express")
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
const PORT = 4000
const mongoDBURL = 'mongodb://root:rootpasswd@mongo:27017/pullupDB?authSource=admin'

app.use(cors())
app.use(express.json())

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: err.message })
});

mongoose.connect(mongoDBURL)
    .then(() => {
        console.log("Connection Successful")
        const server = app.listen(PORT, () => console.log(`Server started at port ${PORT}`))

        process.on("SIGTERM", () => {
            console.log("Received SIGTERM, server shutting down")
            server.close(() => {
                mongoose.connection.close()
                process.exit(0)
            })
        })
    })
    .catch((err) => console.error("Connection Error:", err))