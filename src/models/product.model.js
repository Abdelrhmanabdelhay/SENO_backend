import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    image: {
      url: { type: String, default: '' }, // link to show in the frontend
      publicId: { type: String, default: '' }, // needed to delete it from Cloudinary
    },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
