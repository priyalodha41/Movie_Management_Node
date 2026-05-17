const express=require('express');
const upload =require('../middleware/multer');
const routes =express.Router();

const {displaymoviecontroller,addmoviecontroller,deletemoviecontroller,updatemoviecontroller,editmoviecontroller}=require('../controllers/movie_controllers');
routes.get('/add', (req,res)=>{
    res.render('add');
});

routes.get('/', displaymoviecontroller);

routes.post('/add', upload.single('poster') ,addmoviecontroller);

routes.post('/updatemovie/:id',upload.single('poster'), updatemoviecontroller);
routes.get('/editmovie/:id', editmoviecontroller);

routes.get('/deletemovie/:id', deletemoviecontroller);



module.exports=routes;