import Router from "express";
const router = Router();
import * as blogService from '../Blog/blog.service.js'

// Create Blog
router.post('/create',blogService.createBlog)

// Update Blog
router.patch('/:blogid',blogService.updateBlog)

// Delete Blog
router.delete('/:blogid',blogService.deleteBlog)

// Get All Blogs
router.get('/',blogService.getAllBlogs);

// Get Blog by ID
router.get('/:blogid',blogService.getBlogById);

export default router;