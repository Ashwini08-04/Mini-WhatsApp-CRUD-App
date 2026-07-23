const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
.then(() => {
    console.log("Connection successful");
})
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
    {
        from: "Ashwini",
        to: "Ganesh",
        msg: "Hi! How are you?",
        created_at: new Date(),
    },
    {
        from: "Ganesh",
        to: "Ashwini",
        msg: "I'm good. What about you?",
        created_at: new Date(),
    },
    
    
    {
        from: "Sneha",
        to: "Ashwini",
        msg: "Are you coming to college tomorrow?",
        created_at: new Date(),
    },
    {
        from: "Ashwini",
        to: "Sneha",
        msg: "Yes, I'll be there by 9 AM.",
        created_at: new Date(),
    },
    {
        from: "Amit",
        to: "Rohit",
        msg: "Let's meet for lunch.",
        created_at: new Date(),
    },
    
    {
        from: "Neha",
        to: "Pooja",
        msg: "Happy Birthday! 🎉",
        created_at: new Date(),
    },
    {
        from: "Pooja",
        to: "Neha",
        msg: "Thank you so much! ❤️",
        created_at: new Date(),
    }
];


Chat.insertMany(allChats)
.then((res) => {
    console.log("Data Inserted Successfully");
    console.log(res);
    mongoose.connection.close();   // connection close
})
.catch((err) => {
    console.log(err);
});