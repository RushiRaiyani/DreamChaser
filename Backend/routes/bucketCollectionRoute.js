const { handelGetAllBucketCollections, handelGetBucketCollectionById, handelAddBucketCollection, handelUpdateBucketCollection, handelDeleteBucketCollections,addWithGroupCode,removeMember } = require('../controllers/bucketCollectionController');
const express = require('express');

const bucketCollectionRouter = express.Router();

bucketCollectionRouter.get('/', handelGetAllBucketCollections)

bucketCollectionRouter.get('/:id', handelGetBucketCollectionById)

bucketCollectionRouter.post('/', handelAddBucketCollection)

bucketCollectionRouter.post('/join', addWithGroupCode)

bucketCollectionRouter.put('/:id', handelUpdateBucketCollection)

bucketCollectionRouter.delete('/:id', handelDeleteBucketCollections)

bucketCollectionRouter.delete('/:id/remove-user/:removeId', removeMember);

module.exports = bucketCollectionRouter;