const NotesModel = require("../models/notes.model");

const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;

    let newNote = await NotesModel.create({
      title,
      description,
    });
    return res
      .status(201)
      .json({ message: "Note Created successfully", data: newNote });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getAllNotesController = async (req, res) => {
  try {
    let allNotes = await NotesModel.find();
    return res.status(200).json({
      message: "fetched all notes successfully",
      notes: allNotes,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const getOneNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let note = await NotesModel.findById(noteId);
    return res.status(200).json({
      message: "note fetched successfully",
      note: note,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });
    return res.status(200).json({
      message: "Note updated Successfully",
      data: updatedNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const updateSingleEntityController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    return res.status(200).json({
      message: "Single entity updated successfully",
      note: updatedNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    await NotesModel.findByIdAndDelete(noteId);
    return res.status(200).json({
      message: "Note deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  getOneNoteController,
  updateNoteController,
  updateSingleEntityController,
  deleteNoteController,
};
