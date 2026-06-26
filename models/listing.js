const mongoose=require("mongoose");
const Schema=mongoose.Schema;  
const Review=require("./review.js");
const User=require("./user.js");

const listingSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
   image: {
   url:String,
   filename:String  //we can use it during deleting,updating image
},
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,   //stores objectId if reviews
            ref:"Review",  //model name
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
});

listingSchema.post("findOneAndDelete",async(listing)=>{   //when listing is deleted we want to delete reviews
    if(listing){
        await Review.deleteMany({_id:{$in: listing.reviews}});
    }
});

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;