import Router from "express";
import * as authService from "../../Modules/Auth/auth.service.js";
const router = Router();
// Signup 
router.post('/signup',authService.signUp);

// Login
router.post(' /login', authService.login);
export default router;