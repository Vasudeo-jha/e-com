"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  FormCheckbox,
  FormDatePicker,
  FormFileInput,
  FormInput,
  FormRadioGroup,
  FormSelect,
  FormSwitch,
  FormTextarea,
} from "@/components/common/form";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  password: z.string().min(8, "At least 8 characters"),
  price: z.number({ error: "Price is required" }).positive("Must be more than 0"),
  categoryId: z.string().min(1, "Select a category"),
  description: z.string().max(500).optional(),
  expiryDate: z.date({ error: "Pick a date" }),
  images: z.array(z.any()).min(1, "Add at least one image"),
  isFeatured: z.boolean(),
  agree: z.boolean().refine((v) => v, "Required"),
  paymentMethod: z.enum(["COD", "ONLINE"], { error: "Choose one" }),
});

export default function FormDemoPage() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      password: "",
      price: "",
      categoryId: "",
      description: "",
      expiryDate: null,
      images: [],
      isFeatured: false,
      agree: false,
      paymentMethod: "",
    },
  });

  return (
    <form
      onSubmit={form.handleSubmit((values) => toast.success(JSON.stringify(values)))}
      className="mx-auto flex w-full max-w-xl flex-col gap-5 p-6"
    >
      <FormInput control={form.control} name="name" label="Name" required />
      <FormInput control={form.control} name="password" label="Password" type="password" required />
      <FormInput control={form.control} name="price" label="Price" type="number" prefix="₹" required />
      <FormSelect
        control={form.control}
        name="categoryId"
        label="Category"
        required
        options={[
          { label: "Clothing", value: "c1" },
          { label: "Electronics", value: "c2" },
        ]}
      />
      <FormTextarea control={form.control} name="description" label="Description" maxLength={500} />
      <FormDatePicker control={form.control} name="expiryDate" label="Expiry date" disablePast required />
      <FormFileInput control={form.control} name="images" label="Images" multiple maxFiles={4} required />
      <FormSwitch control={form.control} name="isFeatured" label="Featured" description="Show on home page" />
      <FormRadioGroup
        control={form.control}
        name="paymentMethod"
        label="Payment method"
        options={[
          { label: "Cash on delivery", value: "COD" },
          { label: "Pay online", value: "ONLINE", description: "UPI, cards" },
        ]}
      />
      <FormCheckbox control={form.control} name="agree" label="I agree to the terms" />
      <Button type="submit">Submit</Button>
    </form>
  );
}
