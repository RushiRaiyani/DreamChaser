const mongoose = require('mongoose');

async function connectDB() {
    return mongoose.connect(
        'mongodb+srv://rushiraiyani13_db_user:KiI6ngURmhT0lPCr@cluster0.puvsrx7.mongodb.net/BucketListDB'
    );
}

module.exports = { connectDB };
