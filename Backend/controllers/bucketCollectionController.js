const BucketCollection = require('../models/BucketCollection');
const Bucket = require('../models/bucket');

const handelGetAllBucketCollections = async (req, res) => {
  try {
    let collections;

      if (req.user.role === 'admin') {
      collections = await BucketCollection.find();
    } else {
      collections = await BucketCollection.find({ users: { $elemMatch: { user_id: req.user._id } } });
    }

    // Fetch tasks for each collection
    const collectionsWithTasks = await Promise.all(
      collections.map(async collection => {
        const tasks = await Bucket.find({ collectionId: collection._id }).populate('user_id', 'name email');;
        return { ...collection.toObject(), tasks }; 
      })
    );
    return res.status(200).json(collectionsWithTasks);

  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

const handelGetBucketCollectionById = async (req, res) => {
    const bucketCollectionId = req.params.id;

    try {
        const bucketCollection = await BucketCollection.findById(bucketCollectionId);

        if (!bucketCollection) {
            return res.status(404).json({ error: 'Bucket collection not found' });
        }

        if (
            req.user.role !== 'admin' &&
            !bucketCollection.userId.equals(req.user._id)
        ) {
            return res.status(403).json({ error: 'Access denied' });
        }

        return res.status(200).json(bucketCollection);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

function generateGroupCode(length = 6) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";

    for (let i = 0; i < length; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return code;
}

async function createUniqueGroupCode() {
    let code;
    let exists = true;

    while (exists) {
        code = generateGroupCode();
        exists = await BucketCollection.findOne({ groupCode: code });
    }

    return code;
}

const removeMember = async (req, res) => {
    const { id, removeId } = req.params; // ✅ now both are defined

    try {
        const updatedBucket = await BucketCollection.findByIdAndUpdate(
            id,
            { $pull: { users: { user_id: removeId } } },
            { new: true }
        );

        if (!updatedBucket) {
            return res.status(404).json({ error: "Bucket not found" });
        }

        return res.status(200).json({
            message: "User removed successfully",
            bucket: updatedBucket
        });

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const addWithGroupCode = async (req, res) => {
  // Trim and normalize the code to avoid accidental spaces
  const code = (req.body.code || "").trim();

  if (!code) {
    return res.status(400).json({ error: "Group code is required" });
  }

  try {
    // Case-insensitive search for group code
    const bucket = await BucketCollection.findOne({
      groupCode: { $regex: `^${code}$`, $options: "i" }
    });

    if (!bucket) {
      return res.status(404).json({ error: "Invalid group code" });
    }

    const alreadyMember = bucket.users.some(
      user => user.user_id.toString() === req.user._id.toString()
    );

    if (alreadyMember) {
      return res.status(400).json({ error: "User already in group" });
    }

    // Add current user to bucket members
    bucket.users.push({ user_id: req.user._id });
    await bucket.save();

    res.status(200).json({ message: "Joined successfully", bucket });
  } catch (err) {
    console.error("Error joining bucket:", err);
    res.status(500).json({ error: "Server error" });
  }
};

const handelAddBucketCollection = async (req, res) => {
    const { collectionName, description } = req.body;

    try {
        if (!collectionName) {
            return res.status(400).json({
                error: 'Bucket collection name is required'
            });
        }

        const newBucketCollection = new BucketCollection({
            collectionName,
            description:description,
            groupCode: await createUniqueGroupCode(),
            created_by: req.user._id,
            users: [{ user_id: req.user._id }] // add creator as first member
        });

        await newBucketCollection.save();

        return res.status(201).json(newBucketCollection);

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelUpdateBucketCollection = async (req, res) => {
    const bucketCollectionId = req.params.id;
    const { collectionName,description } = req.body;

    try {
        if (!collectionName) {
            return res.status(400).json({
                error: 'Bucket collection name is required'
            });
        }

        let bucketCollection;

        if (req.user.role === 'admin') {
            bucketCollection = await BucketCollection.findByIdAndUpdate(
                bucketCollectionId,
                { collectionName, description },
                { new: true }
            );
        } else {
            bucketCollection = await BucketCollection.findOneAndUpdate(
                { _id: bucketCollectionId, created_by: req.user._id },
                { collectionName ,description},
                { new: true }
            );
        }

        if (!bucketCollection) {
            return res.status(404).json({
                error: 'Bucket collection not found or access denied'
            });
        }

        return res.status(200).json({
            message: 'Bucket collection updated successfully',
            bucketCollection
        });

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const handelDeleteBucketCollections = async (req, res) => {
    const id = req.params.id;

    try {
        let deletedCollection;

        if (req.user.role === 'admin') {
            deletedCollection = await BucketCollection.findByIdAndDelete(id);
        } else {
            deletedCollection = await BucketCollection.findOneAndDelete({
                _id: id,
                created_by: req.user._id
            });
        }

        if (!deletedCollection) {
            return res.status(404).json({
                error: 'Resource not found or access denied'
            });
        }

        // Delete all buckets associated with this collection
        await Bucket.deleteMany({ collectionId: id });

        return res.status(200).json({
            message: 'Deleted collection and all related buckets successfully'
        });

    } catch (e) {
        return res.status(500).json({
            error: e.message
        });
    }
};



module.exports = {
    handelGetAllBucketCollections,
    handelGetBucketCollectionById,
    handelAddBucketCollection,
    handelUpdateBucketCollection,
    handelDeleteBucketCollections,
    removeMember,
    addWithGroupCode
}