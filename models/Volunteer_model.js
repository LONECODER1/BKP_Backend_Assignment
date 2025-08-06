import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  street: String,
  street2: String,
  city: String,
  state: String,
  zip: String,
  email: String,
  phone: String,
  comments: String,
  volunteeringPrefs: Object,
  shiftPrefs: Object,
}, { timestamps: true });

export default mongoose.model("Volunteer", volunteerSchema);
