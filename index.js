const express=require('express')
const app=express()

//serv static files
app.use(express.static('public/'))

app.get('/',(req,res)=>{
    res.render("pages/home.ejs")
})

app.get('/students',(req,res)=>{

    const students = [
  { name: "Aarav Mehta", rollNo: "101", course: "ExpressJS", batch: "10-12 AM" },
  { name: "Riya Sharma", rollNo: "102", course: "MongoDB", batch: "12-3 PM" },
  { name: "Rohit Patil", rollNo: "103", course: "NodeJS", batch: "2:30-4:30 PM" },
  { name: "Neha Kulkarni", rollNo: "104", course: "EJS", batch: "5-6 PM" },
  { name: "tushar Mehta", rollNo: "101", course: "ExpressJS", batch: "10-12 AM" },
  { name: "Riya Sharma", rollNo: "102", course: "MongoDB", batch: "12-3 PM" },
  { name: "Rohit Patil", rollNo: "103", course: "NodeJS", batch: "2:30-4:30 PM" },
  { name: "Neha Kulkarni", rollNo: "104", course: "EJS", batch: "5-6 PM" }
];

    res.render("pages/students.ejs",{students})
})

app.get('/contact',(req,res)=>{
    res.render("pages/contact.ejs")
})

const PORT=3000
const HOST="127.0.0.1"

app.listen(PORT,HOST,()=>{
    console.log(`SERVER IS RUNNING ON http://${HOST}:${PORT}`);
    
})