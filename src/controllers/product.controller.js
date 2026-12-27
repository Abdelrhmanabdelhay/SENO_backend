import Product from '../models/product.model.js';
import { uploadImage, deleteImage } from '../utils/image.js';

const notFound = (res) => res.status(404).json({ message: 'Product not found' });

export const getAll = async (req, res) => {
  res.json(await Product.find());
};

export const getOne = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  res.json(product);
};

export const create = async (req, res) => {
  const { name, description, price, stock } = req.body || {};
  const product = new Product({ name, description, price, stock });
  await product.validate(); // check the data before uploading anything

  if (req.file) product.image = await uploadImage(req.file.buffer);
  try {
    await product.save();
  } catch (error) {
    await deleteImage(product.image?.publicId);
    throw error;
  }
  res.status(201).json(product);
};

export const update = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);

  // Only change the fields the client actually sent
  for (const field of ['name', 'description', 'price', 'stock']) {
    if (req.body?.[field] !== undefined) product[field] = req.body[field];
  }
  await product.validate();

  const oldImageId = product.image?.publicId;
  if (req.file) product.image = await uploadImage(req.file.buffer);
  try {
    await product.save();
  } catch (error) {
    if (req.file) await deleteImage(product.image.publicId);
    throw error;
  }
  if (req.file) await deleteImage(oldImageId); // remove the old picture
  res.json(product);
};

export const remove = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  await deleteImage(product.image?.publicId);
  res.json({ message: 'Product deleted' });
};
