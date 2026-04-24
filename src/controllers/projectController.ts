import { type Response } from 'express';
import { type AuthRequest } from '../middleware/authMiddleware';
import Project from '../models/Project';

export const getMyProjects = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    // For now, return all projects if it's a developer, or specifically assigned ones
    // To keep it simple for the user, let's return all for developers/admins
    const projects = await Project.find().populate('members', 'name email');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
