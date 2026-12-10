"use client";

import { JSX, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { contactTypes } from "@/types";
import { sendEmail } from "@/services";
import { toast } from "@/components/ui/toast";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";

type FormData = contactTypes.FormData;
const Page = (): JSX.Element => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    setFormData((prev: FormData) => {
      return {
        ...prev,
        [event.target.name]: event.target.value,
      };
    });
  };

  const clearForm = (): void => {
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  const handleSubmit = async (
    event: React.SubmitEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const response = await sendEmail(formData);
      if (response.success) {
        toast.add({
          type: "success",
          description: "Email sent successfully.",
        });
        clearForm();
      } else {
        toast.add({
          type: "error",
          description: "Failed to send email.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="size-full md:w-full flex flex-col text-white p-6">
      <h1 className="text-5xl font-bold text-center">Contact</h1>
      <form onSubmit={handleSubmit} className="w-full md:max-w-2xl mx-auto">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="fieldgroup-name">Name</FieldLabel>
            <Input
              id="fieldgroup-name"
              placeholder="What is your name?"
              name="name"
              value={formData.name}
              onChange={handleFormChange}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
            <Input
              id="fieldgroup-email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              name="email"
              onChange={handleFormChange}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="fieldgroup-message">Message</FieldLabel>
            <Textarea
              placeholder="Type your message here."
              name="message"
              value={formData.message}
              onChange={handleFormChange}
            />
          </Field>
          <Field orientation="horizontal">
            <Button
              type="reset"
              variant="secondary"
              onClick={clearForm}
              size="lg"
              disabled={isSubmitting}
            >
              Reset
            </Button>
            <Button type="submit" size="lg" disabled={isSubmitting}>
              Submit
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </section>
  );
};

export default Page;
