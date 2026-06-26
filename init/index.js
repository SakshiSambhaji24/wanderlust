const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require(("../models/listing.js"));

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("connected to db");
}).catch(err=>{
    console.log(err);
});

async function  main(){
    await mongoose.connect(MONGO_URL);
}

const initDB=async()=>{
   await Listing.deleteMany({}); //delete already present data in DB
   initData.data=initData.data.map((obj)=>({...obj,owner:"69a711eace75ec4fe2233d89"}));  //to add owner in listings map creates new array
    await Listing.insertMany(initData.data);  //data is object in data.js
    console.log("data was initialized");
}

initDB();