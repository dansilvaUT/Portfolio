import type { FormData } from "@/types";

const sendEmail = async (formData: FormData): Promise<void> => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      console.error("Failed to send email");
      return;
    }
  } catch (error) {
    console.error(error);
  }
};

export { sendEmail };
