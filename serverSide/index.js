const bodyParser = require("body-parser");
const express  =  require("express");

const app  = express();

app.use(bodyParser.json());


const Port  = 4001;


app.get("/test",(req,res)=>{
      
      res.send("Hello from server Side"); 
})


app.listen(Port,()=>{
    console.log(`Server  is  been  listening on port ${Port}`);   
} )

