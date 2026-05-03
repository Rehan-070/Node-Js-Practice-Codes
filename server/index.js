let http=require("http")
let server=http.createServer((req,res)=>{
    if(req.url=="/rehan")
    {
        res.end("welcom To Rehan server")
    }
})
server.listen("8000")