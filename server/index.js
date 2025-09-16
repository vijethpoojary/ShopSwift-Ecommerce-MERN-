const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const EmployeeModel = require("./models/Employee");
const productsRoute = require("./routes/productsRoute.js");
const cartRoute = require('./routes/cartRoute.js');


const app = express()
app.use(express.json())
//option:1: allow all origins with default of cors(*)
// app.use(cors());
//option 2: allow custom origin
// app.use(
//     cors({
//         origin: 'http://localhost:5173',
//         methods: ['GET','POST','PUT','DELETE'],
//         allowedHeaders: ['Content-Type'],
//     })
// );
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/Employee" }),
    cookie: { secure: false, httpOnly: true, maxAge: 1000 * 60 * 60 } 
}));


const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin@123";

app.use('/products', productsRoute);
app.use("/uploads", express.static("uploads"));
app.use('/cart', cartRoute);

mongoose.connect("mongodb://127.0.0.1:27017/Employee");

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await EmployeeModel.findOne({ email });
        if (!user) return res.status(404).json({ message: "No record found" });

        if (user.password === password) {
            req.session.userId = user._id;
            req.session.userName = user.name;
            req.session.isAdmin = email === ADMIN_EMAIL && password === ADMIN_PASSWORD;

            return res.status(200).json({ message: "Success", isAdmin: req.session.isAdmin });
        } else {
            return res.status(401).json({ message: "Incorrect password" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

app.post('/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: "Logged out" });
});

app.get('/check-auth', (req, res) => {
    res.json({ isAdmin: req.session.isAdmin || false });
});


app.post('/register',(req,res)=>{
    EmployeeModel.create(req.body)
    .then(employees => res.json(employees))
    .catch(err => res.json(err))
})


app.listen(3001, ()=>{
    console.log("Server is running")
})

app.get('/auth/user', async (req, res) => {
    if (req.session && req.session.userId) {
      try {
        const user = await EmployeeModel.findById(req.session.userId).select("name email");
  
        if (!user) {
          return res.status(404).json({ message: "User not found" });
        }
  
        return res.json({
          userName: user.name,
          email: user.email,
          isAdmin: req.session.isAdmin || false
        });
      } catch (err) {
        console.error("Error fetching user:", err);
        return res.status(500).json({ message: "Server error" });
      }
    } else {
      res.status(401).json({ message: "Not authenticated" });
    }
  });
  




