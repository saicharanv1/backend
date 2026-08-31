const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  getOneNoteController,
  updateNoteController,
  updateSingleEntityController,
  deleteNoteController,
} = require("../controllers/notes.controller");

const router = express.Router();

// create a note
router.post("/create", createNotesController);

// get all notes
router.get("/allNotes", getAllNotesController);

// get one note by id
router.get("/:id", getOneNoteController);

// update a note given its id
router.put("/:id", updateNoteController);

// update a single entity in a note given its id

router.patch("/:id", updateSingleEntityController);

// delete a note given its id
router.delete("/:id", deleteNoteController);

module.exports = router;
