import axios from "axios";
import crypto from "crypto";

const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY ?? "";
const BASE_URL = "https://api.paystack.co";

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${PAYSTACK_SECRET}`,
    "Content-Type": "application/json",
  },
});

export interface InitializePaymentParams {
  email: string;
  amount: number;
  reference?: string;
  callbackUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface InitializePaymentResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

export interface VerifyPaymentResponse {
  status: boolean;
  message: string;
  data: {
    status: "success" | "failed" | "abandoned";
    reference: string;
    amount: number;
    paid_at: string;
    customer: { email: string };
    metadata?: Record<string, unknown>;
  };
}

export async function initializePayment(params: InitializePaymentParams): Promise<InitializePaymentResponse> {
  const reference = params.reference ?? `SD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const { data } = await client.post<InitializePaymentResponse>("/transaction/initialize", {
    email: params.email,
    amount: params.amount,
    reference,
    callback_url: params.callbackUrl,
    metadata: params.metadata,
  });
  return data;
}

export async function verifyPayment(reference: string): Promise<VerifyPaymentResponse> {
  const { data } = await client.get<VerifyPaymentResponse>(`/transaction/verify/${reference}`);
  return data;
}

export function validateWebhookSignature(payload: string, signature: string): boolean {
  const secret = process.env.PAYSTACK_WEBHOOK_SECRET ?? PAYSTACK_SECRET;
  const hash = crypto.createHmac("sha512", secret).update(payload).digest("hex");
  return hash === signature;
}

export function generateReference(prefix = "SD"): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
