
import User from "../models/user.model.js"
import jwt from "jsonwebtoken"

export const googleAuth = async (req, res) => {
    try {
        const { name, email, avatar } = req.body

        // Check email
        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            })
        }

        // Find existing user
        let user = await User.findOne({ email })

        // Create new user if not found
        if (!user) {
            user = await User.create({
                name,
                email,
                avatar
            })
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        )

        // Set authentication cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)

    } catch (error) {
        console.error("Google auth error:", error)

        return res.status(500).json({
            message: `Google auth error: ${error.message}`
        })
    }
}


export const logOut = async (req, res) => {
    try {

        // Clear authentication cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "none"
        })

        return res.status(200).json({
            message: "Logout successfully"
        })

    } catch (error) {
        console.error("Logout error:", error)

        return res.status(500).json({
            message: `Logout error: ${error.message}`
        })
    }
}
