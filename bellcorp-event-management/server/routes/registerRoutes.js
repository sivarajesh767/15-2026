import express from "express";
import protect from "../middleware/protect.js";
import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

const router = express.Router();

router.post("/:eventId", protect, async(req,res)=>{
  const exist = await Registration.findOne({
    userId:req.user._id,
    eventId:req.params.eventId
  });

  if(exist) return res.json({msg:"Already registered"});

  const event = await Event.findById(req.params.eventId);
  const count = await Registration.countDocuments({eventId:event._id});

  if(count >= event.capacity)
    return res.json({msg:"Event Full"});

  await Registration.create({
    userId:req.user._id,
    eventId:event._id
  });

  res.json({msg:"Registered"});
});

export default router;