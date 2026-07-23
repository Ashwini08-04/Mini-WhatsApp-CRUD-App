const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

main()
.then((res)=>
    {console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


//Index Route

app.get("/chats", async (req, res) => {

    let search = req.query.search;

    let chats;

    if (search) {

        chats = await Chat.find({
            from: { $regex: search, $options: "i" }
        }).sort({ created_at: -1 });

    } else {

        chats = await Chat.find()
            .sort({ created_at: -1 });

    }

    res.render("index.ejs", { chats });

});

//New Route
app.get("/chats/new",(req,res)=>{
  res.render("new.ejs");
})

//Create Route
app.post("/chats",(req,res)=>{
    let{from,msg,to}= req.body;
    let newChat = new Chat({
        to : to,
        from:from,
        msg : msg,
        created_at : new Date()
    });

    newChat
    .save()
    .then((res)=>{
        console.log("chat was saved")
    })
     .catch((err)=>{
        console.log(err);
     })  
    
    res.redirect("/chats");
});

// Show Route
app.get("/chats/:id", async (req, res) => {

    let { id } = req.params;

    let chat = await Chat.findById(id);

    res.render("show.ejs", { chat });

});

//Edit Route
app.get("/chats/:id/edit",async(req,res)=>{
    let{id} = req.params;
    let chat = await Chat.findById(id);

   res.render("edit.ejs",{chat});
});

//update Route
app.put("/chats/:id", async (req, res) => {

    let { id } = req.params;
    let { newMsg } = req.body;

    let updateChat = await Chat.findByIdAndUpdate(
        id,
        { msg: newMsg },
        {
            runValidators: true,
            new: true
        }
    );

    console.log(updateChat);

    res.redirect("/chats");

});

// Destroy Route
app.delete("/chats/:id", async (req, res) => {

    let { id } = req.params;

    let deletedChat = await Chat.findByIdAndDelete(id);

    console.log(deletedChat);

    res.redirect("/chats");

});

//Home route
app.get("/", (req, res) => {

    res.send("Hello World");

});


//server start

const port = 8080;

app.listen(port, () => {

    console.log(`Server is listening on port ${port}`);

});