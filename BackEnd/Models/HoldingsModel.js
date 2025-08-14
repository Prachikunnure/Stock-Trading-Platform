
const {model} =require("mongoose");
const { HoldingSchmea } = require("../Schemas/HoldingSchema");

const HoldingModel=new model("holding",HoldingSchmea);

module.exports={HoldingModel};