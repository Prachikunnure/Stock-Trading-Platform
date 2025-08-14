require('dotenv').config();
const express=require("express");
const app=express();

const bodyParser = require("body-parser");
const cors=require("cors");

const mongoose=require('mongoose');

const {HoldingModel}=require("./Models/HoldingsModel");
const {PositionsModel} =require("./Models/PositionsModel");
const {OrdersModel}=require("./Models/OrdersModel");

const PORT=process.env.PORT || 3002;
const URL=process.env.Mongo_Url;

app.use(cors());//setup of cors and bodyparser for backend server to handle APIs
app.use(bodyParser.json());
;
// const {OrdersModel} =require("./Models/PositionsModel");

// app.get("/addHoldings",async(req,res)=>
// {
//     let tempHolding=[
      
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];

// // we have saved here the above tempholding array
//  tempHolding.forEach((item)=>
// {
// let newholding=new HoldingModel({
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
// });
//   newholding.save();
// }) ;
// res.send("Done!")  
// });

// app.get("/addPositions",async(req,res)=>
// {
//     let tempPosition=[
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];
//  tempPosition.forEach((item)=>
// {   let newpositions=new PositionsModel({   //creating models for each item
//     product: item.product,
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
//     isLoss: item.isLoss,
// });
// PositionsModel.deleteMany({});
//  newpositions.save();

// });
// res.send("Positions Done!!")

// });


// Authentication
// Import your auth routes
const authRoutes = require("./UseAuthentication/Routes/authRoute");

// Use them
app.use("/api/auth", authRoutes);

// Example: Protect a route with AuthMiddleware
const { verifyToken } = require("./UseAuthentication/Middlewares/AuthMiddleware");

app.get("/addHoldings",async(req,res)=> //whole data has store at that path and craeting new variable to find these all data
{
let allholdings=await HoldingModel.find({});//data fetching      
res.json({allholdings});
});

app.get("/addPositions",verifyToken,async(req,res)=>
{
let allpositions=await PositionsModel.find({});//data fetching
res.json({allpositions});
});

// Order Schema and assigned model and saved
app.post("/newOrder",async(req,res)=>
{
let newOrder=new OrdersModel({
    name: req.body.name,
    qty:req.body.qty,
    price: req.body.price,
    mode:req.body.mode
});
 await newOrder.save();
res.send("Order send!!");
});

app.listen(PORT,()=>
{
    console.log("App is listening");
    mongoose.connect(URL);   //app is listening datbase connection is successfull now
     console.log("Database Connected");  //if it gives authentication error while connecting then that can be bcz we are not including 0.0.0.0/0
})
// start with npm start intead of nodemon index.js