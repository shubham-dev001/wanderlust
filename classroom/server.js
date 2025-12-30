const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
secret: "mysupersecretstring", 
resave: false, 
saveUninitialized: true
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req, res, next) => {
     res.locals.errorMsg = req.flash("error");
     res.locals.successMsg = req.flash("success");
     next();
});



app.get("/register", (req, res) => {
let {name = "anonymous"} = req.query;
    req.session.name = name;

    if(name === "anonymous") {
       req.flash("error", "user not register successful");
    }else{
        req.flash("success", "user register successful");
    }
    
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    
    res.render("page.ejs", {name: req.session.name, msg: req.flash("success")});
});


// app.get("/getcount", (req, res) => {
//     if(req.session.count) {
//         req.session.count++;
//     }else{
//          req.session.count = 1;
//     }
   
//     res.send(`you sent a request ${req.session.count} times`)
// });


// app.get("/test", (req, res) => {
//     res.send("test Successful");
// });

app.listen(3000, () => {
    console.log("sever is listening port 3000");
});





// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretceode"));


// app.get("/getcookies",(req,res) => {
//    res.cookie("greet", "hello");
//    res.send("sent you some cookies");
// });

// app.get("/greet", (req, res) => {
//     let {name = "anonymous"} = req.cookies;
//     res.send(`hi ${name}`);
// });

// app.use("/verify", (req, res) => {
//     console.log(req.signedCookies);
//     res.send("verifyied");
// });


// app.get("/getsignedcookie", (req, res) => {
//     res.cookie("made-in", "india", {signed: true});
//     res.send("sent your cookies");
// });

// app.get("/verify", (req, res) => {
//   console.log(req.signedCookies);
//   res.send("verify");
// });


// app.get("/", (req, res) => {
//    console.dir(req.cookies);
//     res.send("Hi, I am Root")
// });

// app.use("/users", users);
// app.use("/posts", posts);