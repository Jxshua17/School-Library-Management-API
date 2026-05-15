const express = require("express");
const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const libraryAttendantRoutes = require("./routes/libraryAttendantRoutes");
const studentRoutes = require("./routes/studentRoutes");
const connectDB = require("./config/database");

const app = express();
app.use(express.json());

app.use("/api", authorRoutes);
app.use("/api", bookRoutes);
app.use("/api", libraryAttendantRoutes);
app.use("/api", studentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`the port currently running is ${process.env.PORT}.`);
});
