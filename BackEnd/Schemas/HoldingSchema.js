// There can be multiple schema at one file
const {Schema} = require("mongoose");
const HoldingSchmea=new Schema({
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
});

module.exports={ HoldingSchmea }