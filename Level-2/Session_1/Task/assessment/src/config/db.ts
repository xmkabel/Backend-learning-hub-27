import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  const URI = process.env.MONGO_URI;
  if (!URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }else {
    // TODO: connect with mongoose, log success
    try {
      await mongoose.connect(URI);
      console.log("Connected to MongoDB");
      // TODO: on failure log the error and exit the process (process.exit(1))
    } catch (error) {
      console.error("Error connecting to MongoDB:", error);
      process.exit(1);
    }
  }
};
