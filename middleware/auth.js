import jwt from 'jsonwebtoken';

export const verifyUser = (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization

    if(authHeader && authHeader.startsWith("Bearer ")){
        token = authHeader.split(" ")[1];

    }
    if(!token) return res.json({message:"Unauthorized "})

    try{
        const decoded = jwt.verify(token, "jwt-secret-token");

        req.user = decoded;
        next();
    }catch(err){
        res.json(err);
    }


};