import dns from "dns";
import "dotenv/config";
import mongoose from "mongoose";
import Product from "../src/modules/product/product.model.js";

// dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const TOTAL_PRODUCTS = 200000;
const BATCH_SIZE = 5000;

const categories = [
  "electronics",
  "fashion",
  "books",
  "home",
  "sports",
  "beauty",
  "toys",
  "grocery",
];

function randomPrice() {
  return Number((Math.random() * 10000 + 100).toFixed(2));
}

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Clearing old products...");
    await Product.deleteMany({});

    console.log("Seeding products...");

    let inserted = 0;

    while (inserted < TOTAL_PRODUCTS) {
      const batch = [];

      for (let i = 0; i < BATCH_SIZE && inserted < TOTAL_PRODUCTS; i++) {
        const index = inserted + 1;

        batch.push({
          name: `Product ${index}`,
          category: categories[index % categories.length],
          price: randomPrice(),
        });

        inserted++;
      }

      await Product.insertMany(batch, { ordered: false });
      console.log(`Inserted ${inserted}/${TOTAL_PRODUCTS}`);
    }

    console.log("Seeding complete");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seedProducts();
