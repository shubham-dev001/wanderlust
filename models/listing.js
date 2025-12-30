const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    // image: {
    //    type: String,
    //    default: "https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg",
    //    set: (v) =>
    //     v === ""
    //    ? "https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg" : v,
    // },

    image: {
        url: String,
        filename: String,
    },
    price: Number,
    location: String,
    country: String,
    reviews:
    [
        {
            type: Schema.Types.ObjectId, 
            ref: "Review"
        },
    ],
    owner: {
        type: Schema.Types.ObjectId, 
        ref: "User"
    }
});

listingSchema.post("findOneAndDelete", async( listing ) => {
    if(listing) {
          await Review.deleteMany({_id: {$in: listing.reviews}});
    } 
});

const Listing= mongoose.model("Listing", listingSchema);
module.exports = Listing;