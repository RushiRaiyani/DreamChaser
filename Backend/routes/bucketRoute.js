const { handelGetAllBuckets, handelGetBucketById, handelAddBucket, handelUpdateBucket, handelDeleteBucket } = require('../controllers/bucketController');
const express = require('express');

const bucketRouter = express.Router({ mergeParams: true });

bucketRouter
  .route('/')
  .get(handelGetAllBuckets)
  .post(handelAddBucket);

bucketRouter
  .route('/:bucketId')
  .get(handelGetBucketById)
  .put(handelUpdateBucket)
  .delete(handelDeleteBucket);

module.exports = bucketRouter;