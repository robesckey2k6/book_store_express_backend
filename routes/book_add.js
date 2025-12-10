import Book from "leanback/models/book_model";
import {book_schema} from "leanback/schemas/book_schema";

export default async function book_add(req, res) {
    const body = req.body;

    const result = book_schema.validate(body);

    if(result.error) {
        res.status(400).json({
            message: 'Invalid request'
        });
    }

    const this_book = await Book.create({
        title: body.title,
        language: body.language,
        page_count: body.page_count,
        author: body.author,
        image: {
            file_name: body.image_fname
        }
    });

    res.status(200).json({
        message: 'Book sucessfully added',
        book_id: this_book.id
    });
};
