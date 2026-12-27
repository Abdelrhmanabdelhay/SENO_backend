import multer from 'multer';

const allowed = ['image/jpeg', 'image/png', 'image/webp'];

// Keep the file in memory, then send it to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (allowed.includes(file.mimetype)) return cb(null, true);
    const error = new Error('Only JPG, PNG or WEBP images are allowed');
    error.status = 400;
    cb(error);
  },
});

export default upload;
