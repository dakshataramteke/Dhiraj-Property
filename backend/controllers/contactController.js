import contactSchema from "../validation/contact.js";
import createContact from "../models/contactModels.js";

const submitContact = async (req, res) => {
  console.log("The Request body is ", req.body);

  // Validate request body
  const { error, value } = contactSchema.validate(req.body);

  if (error) {
    return res
      .status(400)
      .json({ success: false, error: error.details[0].message });
  }

  const { name, email, phone, message } = value;

  try {
    const newContact = await createContact({ name, email, phone, message });
    res.status(201).json({ success: true, data: newContact });
  } catch (err) {
    console.error(err);
    if (err.code === "23505" && err.detail.includes("email")) {
      return res
        .status(409)
        .json({ success: false, error: "Email already exists" });
    }
  }
};

export default submitContact;
