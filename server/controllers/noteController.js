import BugBountyNote from '../models/BugBountyNote.js';

export const getNotes = async (req, res) => {
  try {
    const notes = await BugBountyNote.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const note = await BugBountyNote.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const createNote = async (req, res) => {
  try {
    const { target, finding, severity, status, evidence, notes } = req.body;
    if (!target || !finding) {
      return res.status(400).json({ message: 'Target and finding are required' });
    }
    const note = await BugBountyNote.create({
      user: req.user._id,
      target,
      finding,
      severity,
      status,
      evidence,
      notes,
    });
    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const note = await BugBountyNote.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await BugBountyNote.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};