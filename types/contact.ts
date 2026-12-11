interface FormData {
  name: string;
  email: string;
  message: string;
}

interface SendEmailResponse {
  success: boolean;
  status: number | null;
}

export type { FormData, SendEmailResponse };
