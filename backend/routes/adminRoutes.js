import express from 'express';
import { protect, admin } from '../middleware/auth.middleware.js';
import {
  submitApplicant,
  signupAdmin,
  loginAdmin,
  logoutAdmin,
  getApplicants,
  refreshToken,
} from '../controllers/adminController.js';

const router = express.Router();


router.post('/applicants', submitApplicant);
router.post('/signup', signupAdmin);
router.post('/login', loginAdmin);
router.post('/refresh', refreshToken);
router.post('/logout', protect, admin, logoutAdmin);

router.get('/applicants', protect, admin, getApplicants);

export default router;