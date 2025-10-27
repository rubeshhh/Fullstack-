import mongoose from 'mongoose';

const NotesSchema = new mongoose.Schema({
    title:{
        type:String
    },
    content:{
        type:String,
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

export default mongoose.model("Notes",NotesSchema)