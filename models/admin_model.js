import mongoose from "leanback/db.js";

const {Schema, model} = mongoose;

const admin_schema = new Schema({
    username: {
        type: String,
        required: true
    },
    password_hash: {
        type: String, 
        required: true
    }
});
const Admin = model('Admin', admin_schema);
export default Admin;
