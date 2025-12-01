import express from "express";
import submitContact from "./controllers/contactController.js";
import sellingRequest from "./controllers/sellingController.js";
import buyingRequest from "./controllers/BuyRequestController.js";
import valueRequest from "./controllers/valuationRequestController.js";

import cors from "cors";

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/contact", submitContact);
app.post("/sell", sellingRequest);
app.post("/buy", buyingRequest);
app.post("/request", valueRequest);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
