import nodemailer from 'nodemailer';
import Grievance from '../models/Grievance.js';
import User from '../models/User.js';

// Create transporter with your SMTP config
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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

    // Fetch user email for notification
    const user = await User.findById(grievance.user);

    // Prepare email data
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: `Update on your grievance: ${grievance.title}`,
      text: `Your grievance status has been updated to: ${grievance.status}.\nResolution note: ${grievance.resolutionNote || 'No notes provided.'}`,
    };

    // Send email
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Email sending error:', error);
      } else {
        console.log('Email sent:', info.response);
      }
    });

    res.json(grievance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
