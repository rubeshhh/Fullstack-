// // server.mjs
// import { createServer } from 'node:http';

// const server = createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('Hello World!\n');
// });

// // starts a simple http server locally on port 3000
// server.listen(3000, '127.0.0.1', () => {
//   console.log('Listening on 127.0.0.1:3000');
// });

// // run with `node server.mjs`



// import { log } from 'node:console';
// import os from 'node:os';

// console.log(os.platform())
// console.log(os.arch())
// console.log(os.cpus())


// const fs = require('fs');

// fs.writeFile("code.txt", "heloo..", (err) => {
//   if (err) return console.log(err);
//   console.log("file saved");
// });

// fs.readFile("code.txt", "utf-8", (err, data) => {
//   if (err) return console.log(err);
//   console.log(data);
// })
import express from 'express';
import cors from 'cors'
import userRoute from './routes/userRoute.js';
import notesRoute from './routes/notesRoute.js';
import mongoose from 'mongoose';

const app = express();

app.use(express.json());

app.use(cors({
  origin:"http://localhost:3000",
  credentials:true,
  methods:["GET","POST","PUT"]
}))

mongoose.connect("mongodb+srv://rubesh:ruu19022006@rubesh.sjsrrro.mongodb.net/notesdb?retryWrites=true&w=majority")
    .then(() => console.log("Connected to MongoDB Atlas"))
    .catch(err => console.log("MongoDB connection error:", err));




const PORT = 4000;

// app.use((req,res,next)=>{
//   console.log(`${req.url} ${req.method}`)
//   next()
// })

// const auth = (req,res,next)=>{
//   if(req.headers.authorization === "Hello World"){
//     next()
//   }else{
//     res.status(404).json({message:"unauthorized"})
//   }
// }

// app.get('/', (req, res) => {
//   res.send('Helloo!');
// });

// app.get('/about', (req, res) => {
//   res.json({ name: "John", age: 30 });
// });


// app.post('/login',auth, (req, res) => {
//   const name = req.body.name;
//   const email = req.body.email;

//   res.json({ name: name, email: email });
// });



app.use('/api/user',userRoute)
app.use('/api/note',notesRoute)


// GET - list all users


// POST - add a new user
app.post('/user', (req, res) => {

});

// PUT - update existing user by id
// app.put('/user/:id', (req, res) => {
//   const id = parseInt(req.params.id); // get user id from URL
//   const name = req.body.name; // new name from request body

//   const user = users.find(u => u.id === id);
//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   user.name = name; // update user name
//   res.json(user); // send updated user back
// });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});