import express from "express";

const app = express();

app.get("/healthy", (req, res) => {
    res.json({
        message: "healthy",
        success: true
    });
});

export default app;