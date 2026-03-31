const express = require("express")
const noteModel = require("./models/note.model")
const cors = require("cors")
const path = require("path")

const app = express()


app.use(express.json())
app.use(cors())
app.use(express.static("./public"))



/**
 * - POST  /api/notes
 * - create new note and save data in mongodb
 * - req.body = {title, description}
 */

app.post("/api/notes", async (req, res)=>{
    const {title, description} = req.body

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message :"note created successfully",
        note
    })
})


/**
 * - GET /api/notes 
 * - get all the notes from database
 */


app.get("/api/notes", async (req, res)=>{
    const note = await noteModel.find()
    res.status(200).json({
        message : "notes fetched successfully",
        note
    })
})



/**
 * - DELETE - /api/notes/:id
 * - dlete note with the id from req.params
 */

app.delete("/api/notes/:id", async (req, res)=>{
    const id = req.params.id

    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message : "note deleted successfully",

    })
})


/**
 * - PATCH - /api/notes/:id
 * - update note
 */

app.patch("/api/notes/:id", async (req, res)=>{
    const id = req.params.id
    const {description} = req.body
    await noteModel.findByIdAndUpdate(id , {description})

    res.status(200).json({
        message : "note updated successfully"
    })
})


app.use('*name', (req, res)=>{
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})





module.exports = app;