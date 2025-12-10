import mongoose from "leanback/db.js";

const {Schema, model} = mongoose;

const image_schema = new Schema({
    file_name: {
        type: String,
        required: true
    }}
);


const book_schema = new Schema({
    title: {
        type: String,
        required: true
    },

    language: {
        type: String,
        required: true
    },

    page_count: {
        type: Number,
        required: true
    },
    
    author: {
        type: String,
        required: true
    },
    image: image_schema
});

const Book = model('Book', book_schema);

export default Book;
