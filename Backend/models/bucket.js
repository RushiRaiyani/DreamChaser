const mongoose = require('mongoose');

const bucketSchema = new mongoose.Schema({
    title: {
        type: String,
        required:true
    },
    description: {
        type: String,
        required:true
    },
    dateOfCompletion: {
        type: Date,
    },
    isCompleted: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date, 
        default: Date.now
    },
    collectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BucketCollection',
        required: true
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    }
})

const Bucket = mongoose.model('Bucket', bucketSchema);

module.exports = Bucket;