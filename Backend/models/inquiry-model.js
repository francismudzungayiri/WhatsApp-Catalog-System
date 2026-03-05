import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    customerPhone: {
      type: String,
    },
    message: {
      type: String,
    },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },

    source: {
      type: String,
      default: "whatsapp",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
