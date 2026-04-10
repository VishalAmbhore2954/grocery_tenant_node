import dotenv from 'dotenv';
import sequelize from '../config/tenantDB.js';
import { QueryTypes } from 'sequelize';

dotenv.config();

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

         // 2. Secure parameterized query
        const users = await sequelize.query(
            `SELECT shopname, email, password FROM tenant WHERE email = :email LIMIT 1`,
            {
                replacements: { email },
                type: QueryTypes.SELECT
            }
        );
        console.log("User data is",users);
        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // Remove password before sending response
        delete user.password;

        return res.status(200).json({
            message: "Login successful",
            data: user
        });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};