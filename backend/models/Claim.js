const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
    itemId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Item"
    },

    claimedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    message: String,
    contact: String,

    status: {
        type: String,
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Claim", claimSchema);
