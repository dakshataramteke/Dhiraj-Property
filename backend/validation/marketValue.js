import Joi from "joi";

const marketValueSchema = Joi.object({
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
  type: Joi.string().required(),
  message: Joi.string().required(),
});

export default marketValueSchema;
