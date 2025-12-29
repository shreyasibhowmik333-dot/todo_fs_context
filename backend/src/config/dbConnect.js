//database:-

import mongoose from "mongoose";

const url = "mongodb+srv://shreyasi:shreyasi@cluster0.66q5jez.mongodb.net/"

export async function dbConnect(){
    try {
        await mongoose.connect(url)
        console.log("MongoDB Connected");
        
    } catch (error) {
        console.log("MongoDB not connected", error);
        
    }
}

