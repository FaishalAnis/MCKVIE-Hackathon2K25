import Grievance from '../models/Grievance.js';
import { v4 as uuidv4 } from 'uuid';


export const createGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.create({
      grievanceId: uuidv4(), // Use imported uuidv4 here
      user: req.user.id,
      ...req.body,
      attachments: req.files ? req.files.map(f => f.path) : []
    });
    res.status(201).json(grievance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getUserGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({ user: req.user.id });
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllGrievancesForAdmin = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  try {
    const grievances = await Grievance.find().populate('user', 'name email');
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateGrievanceByAdmin = async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  try {
    const { status, assignedDepartment, resolutionNote } = req.body;
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) {
      return res.status(404).json({ message: 'Grievance not found' });
    }
    grievance.status = status || grievance.status;
    grievance.assignedDepartment = assignedDepartment || grievance.assignedDepartment;
    grievance.resolutionNote = resolutionNote || grievance.resolutionNote;
    await grievance.save();
    res.json(grievance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
