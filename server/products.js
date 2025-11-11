const mongoose=require("mongoose")

mongoose.connect("mongodb+srv://nagasaianandpetluri:ecommerce@cluster0.65lhbuh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("mongodb connected");
})
.catch(()=>{
    console.log('error');
})

const ecomSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const collection=new mongoose.model('products',ecomSchema);


module.exports=collection;