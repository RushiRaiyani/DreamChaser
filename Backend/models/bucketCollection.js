const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema({
    collectionName: {
        type: String,
        required:true
    },
    description: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    groupCode: {
        type: String,
        unique: true,
        required: true
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
   users: [
        {
            user_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
})

const BucketCollection=mongoose.model('BucketCollection', collectionSchema);

module.exports = BucketCollection;