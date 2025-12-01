import sellingProperty from "../models/sellingModels.js";
import serviceSchema from "../validation/selling.js";

const sellingRequest = async (req, res) => {
  console.log("The Request body is ", req.body);

  // Validate request body
  const { error, value } = serviceSchema.validate(req.body);
  console.log("Joi Error", error);
  if (error) {
    return res
      .status(400)
      .json({ success: false, error: error.details[0].message });
  }

  const { name, email, phone, address, type, message } = value;

  try {
    const newSeller = await sellingProperty({
      name,
      email,
      phone,
      address,
      type,
      message,
    });
    res.status(201).json({ success: true, data: newSeller });
  } catch (err) {
    console.error(err);
    // if (err.code === "23505" && err.detail.includes("email")) {
    //   return res
    //     .status(409)
    //     .json({ success: false, error: "Email already exists" });
    // }
    res.status(500).json({ success: false, error: err });
  }
};

export default sellingRequest;
