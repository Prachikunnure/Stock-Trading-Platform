const{model}= require("mongoose");

const {OrderSchema } = require("../Schemas/OrderSchema");

const OrdersModel=new model("Order",OrderSchema);

module.exports={OrdersModel};