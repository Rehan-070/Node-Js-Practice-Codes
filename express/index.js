let exp=require("express")
const { Mid } = require("./route")
let app=exp()
require("dotenv").config()
app.use(exp.json())



app.get("/",(req,res)=>{
    res.send({status:1,msg:"rehan API"})
})
app.get("/rehan",Mid,(req,res)=>{
    res.send({status:1,msg:"Always Unpredictable  API"})
})
app.get("/rehan/:id",(req,res)=>{
    //intealization of pram :id
    let cid=req.params.id
    //To get dynamic param value from website url
    res.send("hello : "+cid)
})
app.post("/log",(req,res)=>{

    // res.send(
    // {
    //     status:1,
    //     msg:"Log  API",
    //     data:req.query,
    //     data_b:req.body

    // }
    // )
    res.status(200).json( 
        {
            status:1,
            msg:"Log  API",
            data:req.query,
            data_b:req.body
    
        })
})

app.listen(process.env.port)


