import mongoose from "mongoose";

const regSchema = new mongoose.Schema({
  userId:{ type:mongoose.Schema.Types.ObjectId, ref:"User"},
  eventId:{ type:mongoose.Schema.Types.ObjectId, ref:"Event"}
});

export default mongoose.model("Registration", regSchema);