import jwt from 'jsonwebtoken'

// user authentication middleware
const authUser = async (req, res, next) => {
    const { token } = req.headers
    if (!token) {
        return res.json({ success: false, message: 'Not Authorized Login Again' })
    }
    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)
        req.body.userId = token_decode.id
        next()
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export default authUser;

//otp verification tutorials


//https://medium.com/@techsuneel99/building-an-otp-verification-system-with-node-js-and-mongodb-1c70eb3c6171
//https://github.com/srivarshithdaladuli/Email-OTP-Verification/blob/master/server/src/app.js
