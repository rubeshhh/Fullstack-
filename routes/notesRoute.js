import express from 'express'
import { readNotes, createNotes } from '../controller/notesController.js'
import { verifyUser } from '../middleware/auth.js'


const router = express.Router()

router.get("/read",verifyUser,readNotes)
router.post("/create",verifyUser,createNotes)

export default router