import moongose, { Schema, Document } from 'mongoose';

const userSchema=new Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        minlength:5,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minlength:5,
        validate:{
            validator:function(value:string){
                // Regular expression to validate email format
                const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value);
            },
            message:'Invalid email format'
        }
    },
    password:{
        type:String,
        required:true,
        minlength:8,    
    }


},{timestamps:true})

export const User=moongose.model("User",userSchema)