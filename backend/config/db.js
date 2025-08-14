import mongoose from "mongoose";

export const connectDB = async () => {
  
    await mongoose.connect(
      `mongodb+srv://KajalTiwari:KAJU55567@cluster0.mvmk3dd.mongodb.net/food-del`
    )
  .then(() => console.log("MongoDB connected successfully"));
};
