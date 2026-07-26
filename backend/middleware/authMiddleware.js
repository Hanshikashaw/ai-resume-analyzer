const jwt = require("jsonwebtoken");

const protectRoute = (req, res, next) => {
    
    const authorizationHeader =
        req.headers.authorization;

    
    if (
        !authorizationHeader ||
        !authorizationHeader.startsWith("Bearer ")
    ) {
        return res.status(401).json({
            message: "Login required"
        });
    }

    
    const token = authorizationHeader.split(" ")[1];

    try {
        
        const decodedToken = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

       
        req.userId = decodedToken.userId;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = protectRoute;