const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 120
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Rights", "Scheme", "Helpline", "Organization"]
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: 20
    },
    contactNumber: {
      type: String,
      trim: true,
      default: ""
    },
    websiteLink: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
