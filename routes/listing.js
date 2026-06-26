const express=require ("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const Listing=require(("../models/listing.js"));
const {isLoggedIn,isOwner,validateListing}=require("../middelware.js");
const { populate } = require("../models/review.js");
const multer=require('multer');
const {storage}=require("../cloudConfig.js");

const upload=multer({storage});

const listingController=require("../controllers/listings.js");

//Index and create route
router
.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing));

//New route
router.get("/new",
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.renderNewForm));

//show update delete route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destoryListing));

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports=router;