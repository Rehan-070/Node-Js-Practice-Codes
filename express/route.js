//Middleware1

let Mid=(req,res,next)=>{
    if(req.query.mtoken=="" || req.query.mtoken==undefined){
        return res.send({
            status:0,
            "msg":"Please Fill the mtoken"
        })
    }
    if(req.query.mtoken!=process.env.mtoken){
        return res.send({
            status:0,
            "msg":"Please Fill correct the mtoken"
        })
    }
    next()
}


module.exports={Mid}
