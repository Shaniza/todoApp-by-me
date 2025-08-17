const express = require('express')
const app = express();
const {MongoClient, ObjectId} = require('mongodb')
const layout = require('express-ejs-layouts')
const port = 5000
let db;
//congiguration start
//mongodb configuration
async function dbConnection(){
    const client = new MongoClient("mongodb+srv://Shaniza2025:Shaniza123@cluster0.owwguw5.mongodb.net/notesApp?retryWrites=true&w=majority&appName=Cluster0")
    await client.connect()
    console.log("mongoDB connected")
    db = client.db()

}
dbConnection()

app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs')
app.use(layout)



//configuration finished



//=====================
//Rotes
//=====================


//Route: home(views/index.ejs)
app.get('/', function(req,res){
    res.render('index')
})
//Route:login button(views/index.ejs)
app.get('/login',function(req,res){
    res.render('user/login')
})

//Route:Main Interface in note app(notes/index)
app.get('/mainInterface',async function(req,res){
    const noteItems = await db.collection('todoItems').find().toArray()

    res.render('notes/index',{items: noteItems})
}) 


//Route:login button (user/login)
app.post('/user/login',function(req,res){
    res.redirect('/mainInterface')
})
//Route:create new note button
app.get('/notes/create',function(req,res){
    res.render('notes/create')
})
//Route: cancel button in create note(notes/create.ejs)
app.get('/notes',function(req,res){
    res.redirect('/mainInterface')
})
//Route:save button 
app.post('/notes/create',async function(req,res){
    await db.collection('todoItems').insertOne({title: req.body.title, body: req.body.detailsText})
    res.redirect('/mainInterface')
})
//Route:view button(notes/index.ejs)
app.get('/notes/:id/view',async function(req,res){
    const viewItem = await db.collection('todoItems').findOne({_id:new ObjectId(req.params.id)})
    
    res.render('notes/view', {view: viewItem})
})
//Route: Edit button (notes/view.ejs)
app.get('/notes/:id/edit',async function(req, res){
    const id = req.params.id
    const editItem = await db.collection('todoItems').findOne({_id: new ObjectId(id)})
    res.render('notes/edit', {editId: editItem})
})

//Route: Edit note er cancel button
app.get('/notes/:id', function(req,res){
    res.redirect(`/notes/${req.params.id}/view`)
})

//Route: Edit note er save
app.post('/notes/:id/edit',async function(req,res){
    const id = req.params.id
    const editTitle = req.body.title
    const editBody = req.body.body
await db.collection('todoItems').updateOne({_id: new ObjectId(id)}, {$set: {title:editTitle, body:editBody, done:false}})
    
    res.redirect(`/notes/${req.params.id}/view`)
})
//Route: mark as done
app.post('/notes/:id/done',async function(req,res){
    const id = req.params.id
await db.collection('todoItems').updateOne({_id: new ObjectId(id)}, {$set: {done: true}})
    
    res.redirect(`/notes/${id}/view`)
})
//Route: delete
app.post('/notes/:id/delete',async function(req,res){
    const id = req.params.id
    await db.collection('todoItems').deleteOne({_id: new ObjectId(id)})
    res.redirect('/mainInterface')


})

app.listen(port,function(){
    console.log(`Server is running at port:${port}`)
})
















