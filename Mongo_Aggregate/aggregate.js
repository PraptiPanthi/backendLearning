import { connectDB, Order, Product, User } from "./model.js";

//Aggregation Pipeline
//harek status ma kati ota order xa herni
async function countOrderByStatus(){
    await connectDB();
    const result=await Order.aggregate([{
$group:{
    _id:"$status",
    count:{$sum:1}
}
    }])
    console.log("Order by status",result)
}

await countOrderByStatus();
//$status vs $$status
//find vs aggregationmethod

//harek city ma kati ota user xan
async function countUserByCity(){
    const result=await User.aggregate([{
        $group:{
            _id:"$city",
            count:{$sum:1}
        }
    }])
    console.log("count user by city",result);
}

await countUserByCity();

//harek category ko average price kati xa
async function averagePrice()
{
    const result=await Product.aggregate([{
        $group:{
            _id:"$category",
            averagePrice:{$avg:"$price"}
        }
    }])
    console.log("Average is:",result)
}

await averagePrice();

//$lookup: