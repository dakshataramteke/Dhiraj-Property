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
  address: Joi.string().required(),
  phone: Joi.string().allow("").optional(),
  type: Joi.string().required(),
  message: Joi.string().required(),
});

export default serviceSchema;
