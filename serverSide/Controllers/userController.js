const userModel =  require("../Model/userModel");

const  bcrypt  = require("bcrypt");
const  jwt    = require("jsonwebtoken");

const addUser  = async(req,res)=>{
       try {        
  const userForm  = new  userModel(req.body);
        await userForm.save();
        res.status(200).json({
            success : true,
            message  :"Data  had  been  send  successFully",   
        }) 
       } catch (error) {
          res.status(500).json({
                 success : false,
            message  :"Error in server",   
          }) 
       }      
}

const getUser  = async(req,res)=>{
       try {
     const getUserData  =  await userModel.find();   
          res.status(200).json({
              success:true,
             message :"DeptForm  data  had  been successFully  submitted",
             data  : getUserData, 
          })     

       } catch (error) {
        
       }
}



const getUserById  =  async(req,res)=>{
       try {
       const id =  req.params.id;
      const     getDeptFormId   =  await  userModel.findById(id);
      if(!getDeptFormId){
           return res.status(404).json({
              success : false,
              message :""
           })
      } 

    res.status(200).json({
        success : true,
        message  : "User Data had  been successFully  get by  Id   " 
    })

       } catch (error) {
         console.error("Error  occur in  Server");
         res.status(500).json({
             success : false,
             message : "Error  occur in  server"  
         })
       }       
}



const  deleteUserById = async(req,res)=>{
     try {

    const  Id =  req.params.id;
    
    const DelData  =  await userModel.findByIdAndDelete(Id);
    
    res.status(200).json({
        success : true,
        message : "User had been successFully deleted",
        data  : DelData,
    })

     } catch (error) {
       res.status(500).json({
            success : false,
            message :"Data had  not been deleted successFully"       
       })
     }   
}


const  editUserById = async(req,res)=>{
   try {
      const Id = req.params.id;

     const  updateDeptForm  =  await  userModel.findByIdAndUpdate(Id ,  req.body ,{ new :  true } ); 
     res.status(200).json({
        success : true,
        message : "User data had been successFully updated",
        data : updateDeptForm,
     }) 
       
   } catch (error) {
       res.status(500).json({
           sucess : false,
           message : "User data not deleted"   
       })
   }
}

//  Register and  Hash password
const registerUser  = async(req,res)=>{
      try {
        const  hashedPassword  = await  bcrypt.hash(req.body.password ,10);
       const form =  new userModel({
           ...req.body,
           password : hashedPassword,
       })       

        await  form.save();
        res.status(200).json({
            sucess : true,
            message :"Users  had been  successFully Registered"  
        })

      } catch (error) {
           res.status(500).json({
               sucess : false,
               message  :" Users  had  been  not successfully  Registered"
           })
      }
}



//  LogIn  and  Auth

const  loginUser = async(req,res)=>{
     try {
      const  { email ,  password} = req.body;

      const  user =  await  userModel.findOne({email});
      
      if(!user){
        return  res.status(401).json({error :"User not found"});
      }
     
      const  isMatch  = await  bcrypt.compare(password , user.password);

      if(isMatch){
        return  res.status(404).json({error  :"Wrong credentials"});
      }

     // Auth

     const Token  =  jwt.sign({ id :  user._id} , "mySecretkey",{expiresIn :"1h"})  

     } catch (error) {
      
     }
} 



module.exports = {
      addUser,
      getUser,
      getUserById,
      deleteUserById,
      editUserById,
      registerUser,
}