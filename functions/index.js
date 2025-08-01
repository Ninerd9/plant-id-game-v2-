const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

// Initialize Firebase Admin SDK
admin.initializeApp();
const db = admin.firestore();

const app = express();

// Automatically allow cross-origin requests
app.use(cors({ origin: true }));

// API Endpoints
app.post("/scores", async (req, res) => {
    try {
        const { name, score } = req.body;
        if (!name || score === undefined) {
            return res.status(400).json({ error: "Name and score are required" });
        }

        const scoreRef = await db.collection("scores").add({
            name: name,
            score: Number(score),
            createdAt: new Date(),
        });

        res.status(201).json({ id: scoreRef.id });
    } catch (error) {
        console.error("Error adding score:", error);
        res.status(500).send("Error adding score");
    }
});

app.get("/leaderboard", async (req, res) => {
    try {
        const snapshot = await db.collection("scores")
            .orderBy("score", "desc")
            .limit(10)
            .get();

        if (snapshot.empty) {
            return res.status(200).json([]);
        }

        const leaderboard = [];
        snapshot.forEach(doc => {
            leaderboard.push(doc.data());
        });

        res.status(200).json(leaderboard);
    } catch (error) {
        console.error("Error getting leaderboard:", error);
        res.status(500).send("Error getting leaderboard");
    }
});

// Expose Express API as a single Cloud Function
exports.api = functions.https.onRequest(app);
