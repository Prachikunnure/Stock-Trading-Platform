const {model} =require("mongoose");
const {PositionSchema } = require("../Schemas/PositionSchema");

const PositionsModel=new model("Position",PositionSchema);  //new collection will be created using Position

module.exports= { PositionsModel };