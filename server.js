const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const libraryAttendantRoutes = require("./routes/libraryAttendantRoutes");
const studentRoutes = require("./routes/studentRoutes");
const connectDB = require("./config/database");

const express = require("express");

const server = express();
server.use(express.json());
connectDB();

server.use("/api", authorRoutes);
server.use("/api", bookRoutes);
server.use("/api", libraryAttendantRoutes);
server.use("/api", studentRoutes);

server.listen(process.env.PORT, () => {
  console.log(`the port currently running is ${process.env.PORT}.`);
});
