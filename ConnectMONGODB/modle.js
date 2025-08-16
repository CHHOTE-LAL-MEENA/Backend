const { Schema, model } = require("mongoose");

// Define schema
const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    weight: {
      type: Number,
    },
  },
  { timestamps: true }
);

// Export model
const UserModle = model("User", userSchema);
module.exports = UserModle;
