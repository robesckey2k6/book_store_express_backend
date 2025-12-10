import joi from "joi";

export const admin_login_schema = joi.object().keys({
    username: joi.string().alphanum().min(3).max(30).required(),
    password: joi.string().pattern(new RegExp('^[a-zA-Z0-9]{8,30}$')).required()
});


