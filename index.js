const express = require("express")
const dotenv = require("dotenv")
const connectDb = require("./config")
const userRouter = require("./routes/userRoute")
dotenv.config()

const app = express()
const port = process.env.port

app.use(express.json())
app.use(express.urlencoded({extended: false}))

connectDb()

app.get("/", (req,res)=>{
    res.send("Server is running...")
})

//api routes

app.use("/api/user", userRouter)


app.listen(port, ()=>{
    console.log("server is running on port", port)
})