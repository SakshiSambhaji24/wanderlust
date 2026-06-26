const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose").default;

const userSchema=new Schema({
    email:{
        type:String,
        required:true
    }
});
//username and password are automatically define by passportLocalMongoose
userSchema.plugin(passportLocalMongoose);
module.exports=mongoose.model("User",userSchema);