import Router from "express";
import * as userService from '../User/user.service.js'
const router = Router();


// Search User by Name
router.get('/search',userService.searchUser);

// Get User by ID
router.get('/:id',userService.getUserById);

//Update User
router.patch('/:id',userService.updateUser);

export default router;