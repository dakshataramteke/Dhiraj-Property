import valueRequestProperty from "../models/valuationRequestModels.js";
import marketValueSchema from "../validation/marketValue.js";

const valueRequest = async (req, res) => {
  console.log("The Request body is ", req.body);

  // Validate request body
  const { error, value } = marketValueSchema.validate(req.body);

  if (error) {
    return res
      .status(400)
      .json({ success: false, error: error.details[0].message });
  }

  const { name, email, address, type, message } = value;

  try {
    const newRequest = await valueRequestProperty({
      name,
      email,
      address,
      type,
      message,
    });
    res.status(201).json({ success: true, data: newRequest });
  } catch (err) {
    console.error(err);
    // res.status(500).json({ success: false, error: 'Database error' });
    if (err.code === "23505" && err.detail.includes("email")) {
      return res.status(409).json({
        success: false,
        error: "Email already exists. Please try with different Email",
      });
    }
  }
};

export default valueRequest;
