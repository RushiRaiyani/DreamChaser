const express = require('express');
const {handelGetAllUsers, handelGetUserById, handelUpdateUser, handelDeleteUser,handleGetUsersByIds}=require('../controllers/userController');

const userRouter = express.Router();

userRouter.get('/me', (req, res) => {
    res.status(200).json(req.user);
});

userRouter.get('/', handelGetAllUsers)

userRouter.post('/by-ids', handleGetUsersByIds);

userRouter.get('/:id', handelGetUserById)

userRouter.put('/:id', handelUpdateUser) 

userRouter.delete('/:id', handelDeleteUser)

module.exports = userRouter;