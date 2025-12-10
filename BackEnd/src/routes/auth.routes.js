import express from 'express';
import { register } from '../controllers/auth.controller.js';
import { validateRegister } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.post('/register', validateRegister, register);

export default router;

