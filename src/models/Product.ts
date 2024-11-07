import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
});

const Product = mongoose.model('Product', productSchema);

export default Product;

// Add this line to make it a module
export {};