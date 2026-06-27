import mongoose from "mongoose";
import { db_name } from "../constants.js";


const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`mongodb://darshilambaliya:darshil123@ac-otckba9-shard-00-00.b1xfmji.mongodb.net:27017,ac-otckba9-shard-00-01.b1xfmji.mongodb.net:27017,ac-otckba9-shard-00-02.b1xfmji.mongodb.net:27017/?ssl=true&replicaSet=atlas-133ce0-shard-0&authSource=admin&appName=Cluster0`)
        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1)
    }
}

export default connectDB