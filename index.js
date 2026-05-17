const express =require('express');
const app=express();
const dotenv=require('dotenv');
dotenv.config();
connectDb=require('./config/db');
const port =process.env.PORT || 5001;

connectDb();
const routes =require('./routes/Movieroutes');
app.use('/',routes);
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
app.use(express.static('uploads'));

app.set('view engine','ejs');   

app.use('/',routes);

app.listen(port,(err)=>{
    if(!err){
        console.log(`Server is running on http://localhost:${port}`);
    }
})