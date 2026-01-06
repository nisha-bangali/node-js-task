const mongoose = require("mongoose")

const connectDb = async ()=>{
    try {
       await mongoose.connect(process.env.dbURL)
        console.log("MongoDb connect Successfully")
    } catch (error) {
        console.log(error);        
    }
}

module.exports = connectDb