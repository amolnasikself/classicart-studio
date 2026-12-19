import { describe, expect, it } from "vitest";

import { inquirySchema } from "@/lib/inquiry.schema";

const valid = {
  name: "Asha Patil",
  phone: "98765 43210",
  email: "",
  product: "Jointless Wallpaper",
  message: "Living room wall, 12 x 9 ft",
  trap: "",
};

describe("inquiry form rules", () => {
  it("accepts an enquiry with name, phone and a listed product, email left empty", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an enquiry without a phone number", () => {
    expect(inquirySchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
  });

  it("rejects a product that is not on the list", () => {
    expect(inquirySchema.safeParse({ ...valid, product: "Carpets" }).success).toBe(false);
  });

  it("offers Jointless Wallpaper and Gold Foil", () => {
    expect(inquirySchema.safeParse({ ...valid, product: "Gold Foil" }).success).toBe(true);
  });
});
