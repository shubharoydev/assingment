import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.model.js';
import Applicant from '../models/applicant.model.js';

//  Submit Applicant Form (Public)
const submitApplicant = asyncHandler(async (req, res) => {
  const { name, email, phone, role, resume } = req.body;

  const applicant = new Applicant({
    name,
    email,
    phone,
    role,
    resume,
  });

  const createdApplicant = await applicant.save();
  res.status(201).json({ message: 'Application submitted', applicant: createdApplicant });
});

// ✅ Admin Signup
const signupAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const normalizedEmail = email.trim().toLowerCase();
  const existingAdmin = await Admin.findOne({ email: normalizedEmail });
  if (existingAdmin) {
    res.status(400);
    throw new Error('Admin already exists');
  }

  const admin = new Admin({
    name,
    email: normalizedEmail,
    password, 
    role: 'admin',
  });

  const createdAdmin = await admin.save();

  const accessToken = jwt.sign({ userId: createdAdmin._id }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: '15m',
  });
  const refreshToken = jwt.sign({ userId: createdAdmin._id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: '7d',
  });

  createdAdmin.refreshToken = refreshToken;
  await createdAdmin.save();

  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    _id: createdAdmin._id,
    name: createdAdmin.name,
    email: createdAdmin.email,
    role: createdAdmin.role,
  });
});

//  Admin Login 
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const normalizedEmail = email.trim().toLowerCase();
  const admin = await Admin.findOne({ email: normalizedEmail });

  if (!admin) {
    console.error('Login failed: No admin found with email:', normalizedEmail);
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const isMatch = await admin.matchPassword(password);

  if (!isMatch) {
    console.error('Login failed: Password mismatch');
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const accessToken = jwt.sign({ userId: admin._id }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: '15m',
  });
  const refreshToken = jwt.sign({ userId: admin._id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: '7d',
  });

  admin.refreshToken = refreshToken;
  await admin.save();

  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    _id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  });
});



//  Admin Logout
const logoutAdmin = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.user._id);
  if (admin) {
    admin.refreshToken = null;
    await admin.save();
  }

  res.cookie('accessToken', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.cookie('refreshToken', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: 'Logged out successfully' });
});

//  Get All Applicants 
const getApplicants = asyncHandler(async (req, res) => {
  const applicants = await Applicant.find({});
  res.json({
    count: applicants.length,
    applicants,
  });
});

//  Refresh Access Token
const refreshToken = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) {
    res.status(401);
    throw new Error('No refresh token provided');
  }

  const admin = await Admin.findOne({ refreshToken: token });
  if (!admin) {
    res.status(403);
    throw new Error('Invalid refresh token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    if (decoded.userId !== admin._id.toString()) {
      res.status(403);
      throw new Error('Invalid refresh token');
    }

    const accessToken = jwt.sign({ userId: admin._id }, process.env.JWT_ACCESS_SECRET, {
      expiresIn: '15m',
    });

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== 'development',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    res.json({ message: 'Access token refreshed' });
  } catch (error) {
    res.status(403);
    throw new Error('Invalid or expired refresh token');
  }
});

export {
  submitApplicant,
  signupAdmin,
  loginAdmin,
  logoutAdmin,
  getApplicants,
  refreshToken,
};
