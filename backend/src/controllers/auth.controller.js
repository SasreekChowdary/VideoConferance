import { user} from "../models/userSchema.js";
import { Meeting } from "../models/meetingSchema.js";
import httpStatus from "http-status"
import bcrypt, { hash } from "bcrypt"
import crypto from "crypto";
const login = async (req, res) => {
    let { username, password } = req.body;
    try {
        const existingUser = await user.findOne({ username });
        if (!existingUser) { return res.status(httpStatus.NOT_FOUND).json({ message: "User not existed" }) }
        if (await bcrypt.compare(password, existingUser.password)) {
            let token = crypto.randomBytes(20).toString("hex");
            existingUser.token = token;
          await existingUser.save();
            return res.status(httpStatus.OK).json({message : "Login successfully",
                token :token
            })
        }
        else { res.status(httpStatus.NOT_FOUND).json({ messaege: "password incorrect" }) }
    } catch (error) {
        res.status(400).json({ message: `Something went wrong ${error}` });
    }
}

const register = async (req, res) => {
    let { name, username, password } = req.body;
    try {
        const existingUser = await user.findOne({ username })
        if (existingUser) { return res.status(httpStatus.FOUND).json({ message: "User already Existed" }) };
     const hashedPassword = await bcrypt.hash(password, 10);
        let newUser = new user({
            name: name,
            username: username,
            password: hashedPassword
        })
        await newUser.save();
        res.status(httpStatus.CREATED).json({ message: "User registered" });
    } catch (error) {
        res.status(400).json({ message: `Something went wrong ${error}` });
    }
}
const tokenLogin = async(req,res)=>{
    let{token} = req.body;
   const existingUser = await user.findOne({token});
   if(existingUser){
    res.status(httpStatus.OK).json({message : "User Existed"})
   }
   else{
    res.status(httpStatus.UNAUTHORIZED).json({message : "user not found"})
   }
}

// auth.controller.js
const getUserHistory = async (req, res) => {
    const { token } = req.query;
    try {
        const Existinguser = await user.findOne({ token });
        if (!Existinguser) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid or expired token" });
        }
        const meetings = await Meeting.find({ user_id: Existinguser.username });
        res.status(httpStatus.OK).json(meetings);
    } catch (e) {
        res.status(500).json({ message: `Something went wrong ${e}` });
    }
}

const addToHistory = async (req, res) => {
    try {
        const { token, meetingCode } = req.body;

        if (!token || !meetingCode) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "token and meetingCode are required" });
        }

        const Existinguser = await user.findOne({ token });
        if (!Existinguser) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid or expired token" });
        }

        const newMeeting = new Meeting({
            user_id: Existinguser.username,
            meetingCode: meetingCode
        });

        await newMeeting.save();
        res.status(httpStatus.CREATED).json({ message: "Added code to history" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: `Something went wrong: ${e.message}` });
    }
}


export { login, register,tokenLogin,addToHistory,getUserHistory };