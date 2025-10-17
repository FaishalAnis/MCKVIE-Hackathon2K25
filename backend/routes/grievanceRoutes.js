import express from 'express';
import {
  createGrievance,
  getUserGrievances,
  getAllGrievancesForAdmin,
  updateGrievanceByAdmin,
} from '../controllers/grievanceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createGrievance);

router.get('/my', protect, getUserGrievances);

router.get('/', protect, getAllGrievancesForAdmin);

router.patch('/:id', protect, updateGrievanceByAdmin);

export default router;
