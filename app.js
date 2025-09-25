require('dotenv').config();

const express = require("express");
const path = require("path");
const ejsMate = require("ejs-mate");
const complaintsRoutes = require("./routes/complaintsRoutes.js");

const app = express();
const PORT = process.env.PORT || 3000;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "/public")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get("/", (req, res) => res.redirect("/complaints"));
app.use("/complaints", complaintsRoutes);

app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
    console.log("✅ Running in local data mode. All new complaints will be lost on server restart.");
});