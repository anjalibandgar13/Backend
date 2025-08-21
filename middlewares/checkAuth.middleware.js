const jwt = require('jsonwebtoken');

const checkAuth = async(req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Authorization token is missing" });
        }

        if(!process.env.JWT_SECRET) {
            return res.status(500).json({ message: "JWT secret is not set" });
        }
        const jwtPayload = await jwt.verify(token, process.env.JWT_SECRET);
        if (!jwtPayload) {
            return res.status(401).json({ message: "Invalid token" });
        }
        req.user = jwtPayload
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = checkAuth;



// This middleware checks if the user is authenticated by verifying the JWT token.
// If the token is valid, it allows the request to proceed; otherwise, it returns an error response.
// It also handles the case where the JWT secret is not set, returning a 500 error in that case.
// The middleware is used in the blog routes to protect the create blog endpoint, ensuring that only authenticated users can create a blog post.
// The JWT secret is expected to be set in the environment variables, and if it's not, the middleware will return a 500 error indicating that the JWT secret is not set.
// This is important for security, as it prevents unauthorized access to the blog creation functionality.