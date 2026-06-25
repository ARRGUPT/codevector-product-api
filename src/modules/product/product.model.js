import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true, collection: "products" },
);

productSchema.index({ createdAt: -1, _id: -1 });

productSchema.index({ category: 1, createdAt: -1, _id: -1 });

export default mongoose.model("Product", productSchema);
