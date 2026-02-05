const express = require('express');
const app = express();

app.use(express.json());

app.post('/callback', (req, res) => {
    console.log("Callback received:");
    console.log(req.body);
    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.status(200).send("ok")); // Render health check

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);//test
});

