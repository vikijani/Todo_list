import path from 'path';
import { fileURLToPath } from 'url';

import express from 'express';
import "dotenv/config";

import getRoutes from './routes/get-routes.js';
import posrtRoutes from "./routes/post-routers.js";
import taskRoutes from "./routes/task.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(posrtRoutes);
app.use(getRoutes);
app.use(taskRoutes);

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log("Server on port:" + PORT);
})

export {__dirname as rootPath};