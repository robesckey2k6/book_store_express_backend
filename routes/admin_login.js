import joi from "joi";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import Admin from "leanback/models/admin_model";

import {admin_login_schema} from "leanback/schemas/admin_login_schema";

export default async function admin_login(req, res) {
    const body = req.body;
    const result = admin_login_schema.validate(body);

    if(result.error) {
        res.status(400).json({
            message: 'Invalid login request'
        });
    }
    
    const this_admin = await Admin.findOne({
        username: body.username
    });

    if(!this_admin) {
        res.status(404).json({
            message: 'Account not found'
        });
    }
    
    try {
        const result = await bcrypt.compare(body.password, this_admin.password_hash);
        
        const secret_key = process.env.JWT_SECRET;
        const options = { expiresIn: process.env.ADMIN_TOKEN_EXPIRY_TIME };
        var pass = false;

        if(result) {
           pass =  true;
        }

        const payload = { adminId: this_admin.id, pass: pass}; 

        const token = jwt.sign(payload, secret_key, options);

        res.status(200).json({
            token: token
        });
    }
    catch(err) {
        console.log(err);
    }
};
