import { ApiError } from "../utils/ApiError.js";

export const validate = (schema) => (req, res, next) => {
  const result = schema(req.body);
  if (!result.ok) {
    next(new ApiError(400, "Validation failed", result.errors));
    return;
  }
  req.body = result.value;
  next();
};
