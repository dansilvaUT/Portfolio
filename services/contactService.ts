import type { contactTypes } from "@/types";

const sendEmail = async (
  formData: contactTypes.FormData,
): Promise<contactTypes.SendEmailResponse> => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      return { success: false, status: response.status };
    }

    return { success: true, status: response.status };
  } catch (error) {
    console.error("Failed to Send Email", error);
    return {
      success: false,
      status: null,
    };
  }
};

export { sendEmail };
