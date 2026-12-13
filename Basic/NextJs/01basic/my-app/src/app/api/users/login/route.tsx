import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";  
// @ts-expect-error jsonwebtoken types are not installed
import jwt from "jsonwebtoken";  

connect();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;
        console.log("Request body:", reqBody);

        // Check if user exists
        const user = await User.findOne({ email });
        if(!user){
            return NextResponse.json({error: "User does not exist"}, {status: 400});
        }
        // check if password is correct
        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if(!isPasswordCorrect){
            return NextResponse.json({error: "Invalid credentials"}, {status: 400});
        }

        // create a token data
        const tokenData = {
            id: user._id,
            email: user.email,
            username: user.username
        };
        // create a token
        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!, {expiresIn: "1d"});
        const response = NextResponse.json({
            message: "Login successful",
            success: true,
        });
        response.cookies.set("token", token, {
            httpOnly: true,
        })
        return response;

    }
    catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 400});
    }
}