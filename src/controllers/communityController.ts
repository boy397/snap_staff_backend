import { type Response } from 'express';
import { type AuthRequest } from '../middleware/authMiddleware';
import Community from '../models/Community';
import Message from '../models/Message';

export const getAllCommunities = async (req: AuthRequest, res: Response) => {
  try {
    const communities = await Community.find();
    res.json(communities);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getGlobalMessages = async (req: AuthRequest, res: Response) => {
  try {
    const messages = await Message.find({ community: null })
      .populate('sender', 'name role')
      .populate('replyTo')
      .sort({ createdAt: 1 });
    
    // Format for frontend
    const formatted = messages.map(m => ({
      ...m.toObject(),
      sender: {
        name: (m.sender as any).name,
        type: (m.sender as any).role === 'admin' || (m.sender as any).role === 'super_admin' ? 'admin' : 'user'
      }
    }));
    
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const postGlobalMessage = async (req: AuthRequest, res: Response) => {
  try {
    const { message, replyToId } = req.body;
    const newMessage = await Message.create({
      message,
      sender: req.user?.id as any,
      community: null,
      replyTo: replyToId || null
    });
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getCommunityMessages = async (req: AuthRequest, res: Response) => {
  try {
    const { communityId } = req.params;
    const messages = await Message.find({ community: communityId })
      .populate('sender', 'name role')
      .populate('replyTo')
      .sort({ createdAt: 1 });

    const formatted = messages.map(m => ({
      ...m.toObject(),
      sender: {
        name: (m.sender as any).name,
        type: (m.sender as any).role === 'admin' || (m.sender as any).role === 'super_admin' ? 'admin' : 'user'
      }
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const postCommunityMessage = async (req: AuthRequest, res: Response) => {
  try {
    const { communityId, message, replyToId } = req.body;
    const newMessage = await Message.create({
      message,
      sender: req.user?.id as any,
      community: communityId as any,
      replyTo: replyToId || null
    });
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
