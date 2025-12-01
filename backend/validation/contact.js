import Joi from "joi";

const contactSchema = Joi.object({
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
  phone: Joi.number().integer().min(1000000000).max(9999999999).required(),
  message: Joi.string().required(),
});

export default contactSchema;
