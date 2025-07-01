if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing=require("../models/listing.js")
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");
const review = require("../models/review.js");
const {storage}=require("../cloudConfig.js")

const listingController=require("../controllers/listings.js")
const multer  = require('multer')
const upload = multer({ storage })

router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,validateListing,upload.single("listing[image]"), wrapAsync(listingController.createNewListing));

// New
router.get("/new", isLoggedIn,listingController.renderNewForm)

router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing, wrapAsync(listingController.editListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));


// Edit
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;