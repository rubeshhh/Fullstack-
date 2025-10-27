import Notes from "../model/Notes.js";



export const readNotes = async (req, res) => {

  try {
    const allNotes = await Notes.find({});
    res.json({allNotes})
  } catch(err) {
    console.log(err);
   }
}

export const createNotes = async (req, res) => {

    const title = req.body.title
    const content = req.body.content
    
    console.log(req.user.id);
    
    try {
        await Notes.create({
         title:title,
         content:content,
         author:req.user.id
        })
        
        res.json({message:"Note created successfully"})

      } catch(err) {
        console.log(err);
       }

    }