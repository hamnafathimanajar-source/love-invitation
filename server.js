
const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/reply", (req, res) => {

    let boyfriendReply = req.body.reply;

    if (!boyfriendReply || !boyfriendReply.trim()) {
        return res.status(400).send("Please write a reply!");
    }

    console.log("New reply received!");
    console.log("Boyfriend's Reply:", boyfriendReply);

    let replies = [];

    if (fs.existsSync("replies.json")) {
        replies = JSON.parse(fs.readFileSync("replies.json", "utf8"));
    }

    replies.push({
        reply: boyfriendReply,
        date: new Date().toLocaleString()
    });

    fs.writeFileSync("replies.json", JSON.stringify(replies, null, 2));

    res.json({
        message: "Your reply has reached the server successfully!"
    });

});

app.get("/replies", (req, res) => {
    let replies = [];

    if (fs.existsSync("replies.json")) {
        replies = JSON.parse(fs.readFileSync("replies.json", "utf8"));
    }

    res.json(replies);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Love Invitation Server is running!");
});
