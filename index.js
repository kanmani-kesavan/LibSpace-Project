require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connection } = require("./Config/db");
const userRouter = require("./routes/user.route");
const bookRouter = require("./routes/book.route");

const path = require("path");
const errorHandler = require("./middlewares/error_handler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Base Route
app.get("/", (req, res) => {
    res.send({ msg: "Welcome to LibSpace API" });
});

// API Routes
app.use("/api/auth", userRouter);
app.use("/api/book", bookRouter);

// 404 Detection Middleware
app.use("*", (req, res) => {
    res.status(404).send({ msg: "Endpoint Not Found" });
});

// Global Error Handler
app.use(errorHandler);

app.listen(PORT, async () => {
    try {
        await connection;
        console.log(`\x1b[32m[DB]\x1b[0m Connected to Database Successfully`);
        console.log(`\x1b[36m[Server]\x1b[0m LibSpace API is running at http://localhost:${PORT}`);
    } catch (err) {
        console.log("\x1b[31m[DB]\x1b[0m Database connection failed");
        console.error(err);
    }
});
