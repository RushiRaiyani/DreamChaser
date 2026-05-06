const User = require('../models/user');

const handelGetAllUsers = async (req, res) => { 
    try {
        if (req.user.role != 'admin') {
            return res.status(403).json({ error: 'Access denied' });
        }
        const users = await User.find().select('-password');
        res.status(200).json(users);
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
}

const handleGetUsersByIds = async (req, res) => {
  try {
    const { ids } = req.body; 

    const users = await User.find({
      _id: { $in: ids }
    }).select('-password');

    res.status(200).json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

const handelGetUserById = async (req, res) => { 
    const userId = req.params.id;
    try {
        if (req.user._id.toString() === userId || req.user.role == 'admin') { 
            const user=await User.findById(userId).select('-password');
            if(!user){
                return res.status(404).json({error:'User not found'})
            }
            res.status(200).json(user);
        }
        else {
            return res.status(403).json({ error: 'Access denied' });
        }
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
}

const handelUpdateUser = async (req, res) => { 
    const userId = req.params.id;
    const { name } = req.body;
    try {
        if (req.user._id.toString() === userId || req.user.role == 'admin') { 
            const user = await User.findByIdAndUpdate(userId, { name }, { new: true });
            res.status(200).json(user);
        }
        else {
            return res.status(403).json({ error: 'Access denied' });
        }
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
}

const handelDeleteUser = async (req, res) => {
    const userId = req.params.id;
    try {
        if (req.user._id.toString() === userId || req.user.role == 'admin') { 
            await User.findByIdAndDelete(userId);
            res.status(200).json({ message: 'User deleted successfully' });
        }
        else {
            return res.status(403).json({ error: 'Access denied' });
        }
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
}

module.exports = { handelGetAllUsers, handelGetUserById, handelUpdateUser, handelDeleteUser,handleGetUsersByIds }