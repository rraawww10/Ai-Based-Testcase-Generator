import multer from "multer";
import { ApiError } from "../utils/ApiError.js";
import { safeFileName } from "../utils/security.js";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${safeFileName(file.originalname)}`);
  }
});

export const uploadZip = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_UPLOAD_MB || 25) * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.originalname.toLowerCase().endsWith(".zip")) {
      cb(new ApiError(400, "Only ZIP repository uploads are supported"));
      return;
    }
    cb(null, true);
  }
});
