// const mongoose = require("mongoose");
// require("dotenv").config();

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);

//         console.log("MongoDB Connected Successfully");
//     } catch (error) {
//         console.error("MongoDB Connection Failed:", error.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;
// const mongoose = require("mongoose");
// require("dotenv").config();
//  
// const connectDB = async () => {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB Connected Successfully");
// };
//  
// module.exports = connectDB;
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        // Check MongoDB URI
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in environment variables");
        }

        // Reuse existing connection
        if (mongoose.connection.readyState === 1) {
            console.log("MongoDB already connected");
            return;
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        throw error;
    }
};

module.exports = connectDB;

