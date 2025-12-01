// import createConsultation from "../models/consultationModels.js";
import buying from "../models/BuyRequestModel.js";
import serviceSchema from "../validation/service.js";

const buyingRequest = async (req, res) => {
  console.log("The Request body is ", req.body);

  // Validate request body
  const { error, value } = serviceSchema.validate(req.body);

  if (error) {
    return res
      .status(400)
      .json({ success: false, error: error.details[0].message });
  }

  const { name, email, phone, location, type, message } = value;

  try {
    const newBuyer = await buying({
      name,
      email,
      phone,
      location,
      type,
      message,
    });
    res.status(201).json({ success: true, data: newBuyer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Database error" });
  }
};

export default buyingRequest;
