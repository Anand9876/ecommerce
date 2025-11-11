const express=require('express');
const app=express();
const cors=require('cors');
const collection=require("./mongo")
const product_data=require("./products")
app.use(cors({origin:'*'}))

app.use(express.json({limit:'10MB'}))
app.use(express.urlencoded({extended:true,limit:'10MB'}))

app.get('/getProducts',async(req,res)=>{
    try{
        const product=await product_data.find({});
        res.json(product)
    }catch(error){
        console.error(error.message);
        res.status(500).send('Server error')
    }

})
app.post('/postProduct',async(req,res)=>{
    postedProductData=req.body;
    console.log("Received the product data:",postedProductData)
    res.status(200).send({message:'Product data received successfully!'})

})
let allPostedProducts = [];

app.post('/productCart', (req, res) => {
    const newProduct = req.body;
    allPostedProducts.push(newProduct);
    console.log('New product received and stored. Total products:', allPostedProducts.length,allPostedProducts);
    res.status(200).send({ message: 'Product data received successfully!' });
});

app.get('/productCart', (req, res) => {
    if (allPostedProducts.length === 0) {
        res.status(404).send({ message: 'No product data available yet.' });
    } else {
        res.status(200).json(allPostedProducts);
    }
});
app.get('/postProduct', (req, res) => {
    if (Object.keys(postedProductData).length === 0) {
        res.status(404).send({ message: 'No product data available yet.' });
    } else {
        res.status(200).json(postedProductData); 
    }
});
app.post('/login',async(req,res)=>{
            console.log(req.body)
    
        try{
             const checkData=await collection.findOne({username:req.body.email});
             console.log(checkData)
             if(checkData){

    
                if(checkData.password===req.body.password){
                    return res.status(200).json({ message: "Login successful!" });
                }
                else{
                    return res.status(401).json({ error: "Wrong credentials" });
                }
            }else {
            res.status(400).json({ error: "User doesn't exist" });
            }
        }
        catch{
                console.error("Login error:");
        }
})
app.post('/signUp',async(req,res)=>{
        console.log(req.body)

        const loginDetails={
            username:req.body.email,
            password:req.body.password
        }
        try{
        await collection.insertMany([loginDetails])
        res.status(200).json("details received")
        }
        catch{
        console.error("Sign-up error");
        res.status(500).json({ error: "Failed to save user" });
           
        }

})

app.listen(3002,()=>{
    console.log("Server is running on port 3002")
})