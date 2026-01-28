const jwt = require("jsonwebtoken")

exports.verifyToken = (req, res, next) => {

    const token = req.cookies.token;
    try {

        if (!token) {
            return res.json({
                success: false,
                message: "You are not authenticate!"
            })
        }
        const verifytoken = jwt.verify(token, "mysecretkey")
        if (!verifytoken) {
            return res.json({
                success: false,
                message: "You are not authenticate!"
            })
        }
        req.user = verifytoken
        next()

    } catch (error) {
        res.json({
            message: error.message
        })

    }
}