const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = process.env.MONGO_URI;

//calling function main
main()
  .then(() => {
    console.log("Connecte to DB");
  })
  .catch((error) => {
    console.log(error);
  });

//database connection
async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "69995a1f4afc49f754738bec",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized.");
};

initDB();
