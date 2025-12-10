import "./config.js";
import mongoose from "mongoose";

const DB_URL = process.env.DB_URL;

mongoose.connect(DB_URL);

export default mongoose;
