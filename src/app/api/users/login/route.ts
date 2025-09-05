import connectDB from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

connectDB();

export async function POST(request: NextRequest){
    try {
        const reqBody = await request.json();
        const {email,password} = reqBody;
        console.log(reqBody);

        // Check if user exists
        const user = await User.findOne({email});
        if(!user){
            return NextResponse.json({message: "User does not exist"}, {status: 400});
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return NextResponse.json({message: "Invalid credentials"}, {status: 400});
        }

        // create token data
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }

        // create token
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, {expiresIn: "1d"});

        // create response
        const response = NextResponse.json({
            message: "Login successful",
            success: true,
        });

        // set token in cookie
        response.cookies.set("token", token, {
            httpOnly: true,
        });

        return response;
        
    } catch (error: any) {
        return NextResponse.json({message: error.message}, {status: 500});   
    }
}
