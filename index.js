import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import multer from "multer";

import "./config.js";

// loading db
import mongoose from "mongoose";

// middlewares
import authenticate from "./routes/middleware/authenticate.js";

// endpoints
import index_endpoint from "./routes/index_endpoint.js";
import admin_login from "./routes/admin_login.js";
import book_add from "./routes/book_add.js";
import file_upload from "./routes/file_upload.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get('/', index_endpoint);

app.post('/book/add', authenticate, book_add);

const upload = multer({dest: 'uploads/'});
app.post('/file_upload', authenticate, upload.single('file'), file_upload);

app.post('/adminlogin', admin_login);

app.listen(PORT, () => {
    console.log(`Bookstore Backend Running on http://127.0.0.1:${PORT}`);
});


