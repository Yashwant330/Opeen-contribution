import express from "express";
import path from "path"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express();


app.use(express.static(path.join(__dirname,"..","public")))

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","public","index.html"))

})

app.get("/healthy", (req, res) => {
    res.json({
        message: "healthy",
        success: true
    });
});

export default app;