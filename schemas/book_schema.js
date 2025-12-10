import joi from "joi";

export const book_schema = joi.object().keys({
    title: joi.string().alphanum().min(2).max(50).required(),
    language: joi.string().alphanum().min(2).max(50).required(),
    page_count: joi.number().min(0).required(),
    author: joi.string().alphanum().required(),
    image_fname: joi.string().alphanum().required(),
});
