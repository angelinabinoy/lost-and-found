const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: String,
    description: String,
    category: String,
    type: String, // lost or found
    location: String,
    date: String,
    image: String,

    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    status: {
        type: String,
        default: "open"
    }
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
