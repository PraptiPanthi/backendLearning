import mongoose from "mongoose"
import { connectDB, User, Product, Order } from "./model.js";

async function seed() {
  await connectDB();

  await Order.deleteMany({});
  await User.deleteMany({});
  await Product.deleteMany({});

  const [ram, sita, hari, gita, bikash] = await User.insertMany([
    { name: "Ram", city: "Pokhara" },
    { name: "Sita", city: "Kathmandu" },
    { name: "Hari", city: "Pokhara" },
    { name: "Gita", city: "Chitwan" }, // kehi order gareko chaina
    { name: "Bikash", city: "Kathmandu" },
  ]);

  const [momo, chiya, coffee, chowmein, lassi, samosa] = await Product.insertMany([
    { name: "Momo", category: "food", price: 150 },
    { name: "Chiya", category: "drink", price: 30 },
    { name: "Coffee", category: "drink", price: 120 },
    { name: "Chowmein", category: "food", price: 130 },
    { name: "Lassi", category: "drink", price: 90 }, // kasaile order gareko chaina
    { name: "Samosa", category: "food", price: 20 },
  ]);

  await Order.insertMany([
    { userId: ram._id, productId: momo._id, qty: 2, status: "delivered" },
    { userId: ram._id, productId: chiya._id, qty: 3, status: "delivered" },
    { userId: ram._id, productId: coffee._id, qty: 1, status: "pending" },

    { userId: sita._id, productId: coffee._id, qty: 1, status: "delivered" },
    { userId: sita._id, productId: momo._id, qty: 1, status: "cancelled" },
    { userId: sita._id, productId: chowmein._id, qty: 1, status: "delivered" },

    { userId: hari._id, productId: chowmein._id, qty: 2, status: "delivered" },
    { userId: hari._id, productId: momo._id, qty: 1, status: "delivered" },
    { userId: hari._id, productId: chiya._id, qty: 1, status: "cancelled" },

    { userId: bikash._id, productId: samosa._id, qty: 4, status: "delivered" },
    { userId: bikash._id, productId: chiya._id, qty: 2, status: "delivered" },
    { userId: bikash._id, productId: coffee._id, qty: 2, status: "pending" },
  ]);

  console.log("Seed bhayo:");
  console.log("  users   :", await User.countDocuments());
  console.log("  products:", await Product.countDocuments());
  console.log("  orders  :", await Order.countDocuments());
}

seed()
  .catch((err) => {
    console.error("Seed bhayena:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());