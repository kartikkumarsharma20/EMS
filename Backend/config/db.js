const mongoose = require('mongoose')

const connectDB = async()=>{
    try{
        const dns = require('node:dns');
        dns.setServers(['8.8.8.8', '1.1.1.1']);
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB connected successfully")
    }
    catch(err){
        console.log(err,"connection Failed")
        process.exit(1)
    }
}
module.exports = connectDB