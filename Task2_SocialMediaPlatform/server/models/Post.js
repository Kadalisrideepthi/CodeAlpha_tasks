const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
{
    user:{
        type:String,
        required:true
    },

    content:{
        type:String,
        required:true
    },

    image:{
        type:String,
        default:""
    },

    likes:{
        type:Number,
        default:0
    },

    comments:[
        {
            text:String
        }
    ]
},
{
    timestamps:true
}
);

module.exports = mongoose.model("Post", PostSchema);