const Bucket = require('../models/bucket');
const BucketCollection = require('../models/BucketCollection');

const checkCollectionAccess = async (collectionId, user) => {
    if (user.role === 'admin') {
        return true;
    }

    const collection = await BucketCollection.findOne({
        _id: collectionId,
    users: { $elemMatch: { user_id: user._id } }
    });

    return !!collection;
};

const handelGetAllBuckets = async (req, res) => {
    const collectionId = req.params.collectionId;

    try {
        const hasAccess = await checkCollectionAccess(collectionId, req.user);

        if (!hasAccess) {
            return res.status(403).json({ error: 'Access denied' });
        }

const buckets = await Bucket.find({ collectionId })
      .populate('user_id', 'name email');
        return res.status(200).json(buckets);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelGetBucketById = async (req, res) => {
    const bucketId = req.params.bucketId;

    try {
        const bucket = await Bucket.findById(bucketId);

        if (!bucket) {
            return res.status(404).json({ error: 'Bucket not found' });
        }

        const hasAccess = await checkCollectionAccess(
            bucket.collectionId,
            req.user
        );

        if (!hasAccess) {
            return res.status(403).json({ error: 'Access denied' });
        }

        return res.status(200).json(bucket);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelAddBucket = async (req, res) => {
    const { title, description, dateOfCompletion, isCompleted } = req.body;
    const collectionId = req.params.collectionId;

    try {
        if (!title || !description) {
            return res.status(400).json({
                error: 'Title and description are required'
            });
        }

        const hasAccess = await checkCollectionAccess(collectionId, req.user);

        if (!hasAccess) {
                return res.status(403).json({ error: 'Access denied' });
        }

        const bucket = await Bucket.create({
            title,
            description,
            dateOfCompletion,
            isCompleted,
            collectionId,
            user_id: req.user._id
        });

        return res.status(201).json(bucket);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelUpdateBucket = async (req, res) => {
    const bucketId = req.params.bucketId;

    try {
        const bucket = await Bucket.findById(bucketId);

        if (!bucket) {
            return res.status(404).json({ error: 'Bucket not found' });
        }

        const hasAccess = await checkCollectionAccess(
            bucket.collectionId,
            req.user
        );

        if (!hasAccess) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const { title, description, dateOfCompletion, isCompleted } = req.body;

        bucket.title = title ?? bucket.title;
        bucket.description = description ?? bucket.description;
        bucket.dateOfCompletion = dateOfCompletion ?? bucket.dateOfCompletion;
        bucket.isCompleted =
            isCompleted !== undefined ? isCompleted : bucket.isCompleted;

        await bucket.save();

        return res.status(200).json(bucket);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelDeleteBucket = async (req, res) => {
    const bucketId = req.params.bucketId;

    try {
        const bucket = await Bucket.findById(bucketId);

        if (!bucket) {
            return res.status(404).json({ error: 'Bucket not found' });
        }

        const hasAccess = await checkCollectionAccess(
            bucket.collectionId,
            req.user
        );

        if (!hasAccess) {
            return res.status(403).json({ error: 'Access denied' });
        }

        await bucket.deleteOne();

        return res.status(200).json({
            message: 'Bucket deleted successfully'
        });

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};


module.exports = {
    handelGetAllBuckets,
    handelGetBucketById,
    handelAddBucket,
    handelUpdateBucket,
    handelDeleteBucket
}