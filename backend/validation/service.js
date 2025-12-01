import Joi from "joi";

// Buying & Selling Validation
const serviceSchema = Joi.object({
  name: Joi.string()
    .pattern(/^[A-Za-z\s]+$/)
    .min(2)
    .max(100)
    .required()
    .messages({
      "string.pattern.base":
        "Name can only contain letters (A-Z, a-z) and spaces.",
    }),
  email: Joi.string().email().required(),
phone: Joi.string().pattern(/^\d{10}$/).allow("").optional(),
  location: Joi.string().required(),
  type: Joi.string().required(),
  message: Joi.string().required(),
});

export default serviceSchema;
