
import { userModel } from "./models/usermodel.js";
import { taskModel } from "./models/taskmodel.js";
import connectdb from "./connectdb.js";
const students = [
  { name: "Aarav Sharma",   email: "aarav.sharma@example.com",   role: "developer", permission: "read" },
  { name: "Sita Gurung",    email: "sita.gurung@example.com",    role: "developer", permission: "write" },
  { name: "Ramesh Thapa",   email: "ramesh.thapa@example.com",   role: "manager",   permission: "write" },
  { name: "Anisha Rai",     email: "anisha.rai@example.com",     role: "developer", permission: "execute" },
  { name: "Bikash Adhikari",email: "bikash.adhikari@example.com",role: "admin",     permission: "execute" },
  { name: "Pooja Karki",    email: "pooja.karki@example.com",    role: "developer", permission: "read" },
  { name: "Suman Shrestha", email: "suman.shrestha@example.com", role: "manager",   permission: "read" },
  { name: "Nisha Magar",    email: "nisha.magar@example.com",    role: "developer", permission: "write" },
  { name: "Kiran Basnet",   email: "kiran.basnet@example.com",   role: "admin",     permission: "write" },
  { name: "Prabesh Panthi", email: "prabesh.panthi@example.com", role: "developer", permission: "execute" },
];
async function main(){


await connectdb();
const user=userModel.insertMany(students);
if(!user){
    console.log("data not inserted")
}
await mongoose.disconnect();
}

// await main();
await connectdb();

//with N+1 query for admin

async function mainWithPlusOne(){
    let roleAdmin=[];
    const readUser=await userModel.find();
    for(const user of readUser){
        if(user.role==="admin"){
            roleAdmin.push(user);
            await userModel.updateOne({_id:user._id},
                {$set:{permission:["execute","write"]}}
            )
        }
    }
    console.log("user with admin role",roleAdmin)
}

await mainWithPlusOne()

async function  findById(){
    const users=await userModel.find();
    console.log("User id:",users.map(user=>user._id));
}
await findById();