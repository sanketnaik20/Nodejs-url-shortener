const mongoose = require("mongoose");

// Define the URL schema
const urlSchema = new mongoose.Schema(
  {
    shortId: {
      type: String,
      required: true,
      unique: true,
    },
    redirectUrl: {
      type: String,
      required: true,
    },
    visitHistory: [
      {
        timestamp: {
          type: Number, // Unix timestamp (Date.now())
          required: true,
        },
      },
    ],
  },
  { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

// Create the model
const URL = mongoose.model("URL", urlSchema);

// Export the model
module.exports = URL;
