import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default function authenticate (req, res, next) {
    try {
        const authorizationHeader = req.get('Authorization');

        const decode = jwt.verify(authorizationHeader, process.env.JWT_SECRET);
        if(!decode.pass) {
            res.status(404);
        }
        next();
    }
    catch(err) {
        res.status(401).json({
            message: 'Missing / Invalid token'
        });
    }
   
};
