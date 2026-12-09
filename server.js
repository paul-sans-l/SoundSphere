// Deliberately small and poorly structured LOCAL-ONLY teaching server.
// Do not deploy this. It uses synthetic data and intentionally weak controls.
const express=require('express'); const cors=require('cors'); const multer=require('multer'); const path=require('path');
const app=express(); const PORT=3000; const users=[]; const playlists=[]; const reviews=[];
app.use(cors()); app.use(express.json()); app.use(express.urlencoded({extended:true})); app.use(express.static(__dirname));
const upload=multer({dest:path.join(__dirname,'uploads')});
app.post('/api/register',(req,res)=>{let u={id:users.length+1,name:req.body.name,email:req.body.email,password:req.body.password};users.push(u);res.json({ok:true,user:u,token:'user-'+u.id})});
app.post('/api/login',(req,res)=>{let u=users.find(x=>x.email==req.body.email&&x.password==req.body.password);res.json({ok:!!u,user:u||null,token:u?'user-'+u.id:null})});
app.get('/api/users',(req,res)=>res.json(users));
app.post('/api/playlists',(req,res)=>{let p={id:playlists.length+1,name:req.body.name,owner:req.body.owner||1,tracks:req.body.tracks||[]};playlists.push(p);res.send(JSON.stringify({playlist:p}))});
app.get('/api/playlists',(req,res)=>res.json(playlists));
app.post('/api/reviews',(req,res)=>{let r={user:req.body.user,song:req.body.song,rating:req.body.rating,text:req.body.text};reviews.push(r);res.json({saved:true,review:r})});
app.get('/api/reviews',(req,res)=>res.json(reviews));
app.post('/api/upload',upload.single('cover'),(req,res)=>res.json({ok:true,file:req.file}));
app.listen(PORT,()=>console.log('SoundSphere local lab at http://localhost:'+PORT));
