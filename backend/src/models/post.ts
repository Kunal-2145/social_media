import moongose, { Schema, Document } from 'mongoose';

const postSchema=new Schema({
    caption:{
        type:String,
        required:true,
        minlength:1,
    },
    image:{
        type:String,
        required:true,
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:'User',
        required:true,
    }
},{timestamps:true})

export const Post=moongose.model("Post",postSchema)
