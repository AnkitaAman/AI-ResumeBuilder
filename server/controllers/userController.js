import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const generateToken = (userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET, { expiresIn: '7d' })
    return token;
}
// Controller for user-related operations
//POST:/api/users/register
export const registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body;

        // Check if required fields are present
        if(!name || !email || !password){   
            return res.status(400).json({ message: "missing required fields" })

        }

        // check if user already exists
        const user = await User.findOne({ email });
        if(user){
            return res.status(400).json({ message: "user already exists" });

        }

        // Create new user
        const hasedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({ name, email, password: hasedPassword })
        
        //return success message
        const token = generateToken(newUser._id)
        newUser.password = undefined;
        return res.status(201).json({ message: 'user created successfully', user: newUser, token }

        )

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
    }

    // Controller for user-login
    //POST:/api/users/login

    const generateToken = (userId)=>{
    const token = jwt.sign({userId}, process.env.JWT_SECRET, { expiresIn: '7d' })
    return token;
}
// Controller for user-related operations
//POST:/api/users/login
export const loginUser = async (req, res) => {
    try{
        const { email, password } = req.body;


        // check if user already exists
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ message: "invalid email or password" });
        }

        //check if password is correct
        if(!user.comparePassword(password)){
            return res.status(400).json({message: 'Invalid email or password'})

        }
        
        //return success message
        const token = generateToken(User._id)
        newUser.password = undefined;

        return res.status(200).json({ message: 'login successfully', user: newUser, token }

        )

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
    }
    //cotroller for getting user by id
    // GET:/api/users/:id
    export const getUserById = async (req, res) => {
    try{
        

        return res.status(200).json({ message: 'login successfully', user: newUser, token }

        )

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
    }
