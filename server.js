import express from "express";
import bodyParser from "body-parser";
import Replicate from "replicate";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(bodyParser.json());

// Init Replicate
const replicate = new Replicate({
    auth: process.env.REPLICATE_API_TOKEN,
});

// API Endpoint untuk generate kode
app.post("/generate", async (req, res) => {
    try {
        const { prompt } = req.body;

        const output = await replicate.run(
            "ibm-granite/granite-3.3-8b-instruct", // Model Granite di Replicate
            {
                input: {
                    prompt: prompt,
                    max_new_tokens: 300,
                },
            }
        );

        res.json({ code: output.join("") });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Serve frontend
app.use(express.static("public"));

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
