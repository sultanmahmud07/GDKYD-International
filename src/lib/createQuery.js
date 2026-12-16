import axios from "axios";
import { BASEURL } from "../../Constant.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and "testing" normalizes form input to match the backend `/query/create` schema.
 * Required: name, phone, email, inquiryAbout, additionalInfo. Optional: productRef.
 */
export function buildQueryPayload({
  name = "",
  phone = "",
  email = "",
  inquiryAbout = "",
  additionalInfo = "",
  businessName = "",
  productRef = "",
} = {}) {
  const trimmedName = String(name ?? "").trim();
  const trimmedPhone = String(phone ?? "").trim();
  const trimmedEmail = String(email ?? "").trim().toLowerCase();
  const trimmedInquiryAbout = String(inquiryAbout ?? "").trim();
  const trimmedAdditionalInfo = String(additionalInfo ?? "").trim();
  const trimmedBusinessName = String(businessName ?? "").trim();
  const trimmedProductRef = productRef ? String(productRef).trim() : "";

  if (!trimmedName) {
    throw new Error("Please enter your name.");
  }
  if (!trimmedPhone || trimmedPhone.length < 5) {
    throw new Error("Please enter a valid phone number.");
  }
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (!trimmedInquiryAbout) {
    throw new Error("Please specify what your inquiry is about.");
  }
  if (!trimmedAdditionalInfo) {
    throw new Error("Please enter additional information.");
  }

  const payload = {
    name: trimmedName,
    phone: trimmedPhone,
    email: trimmedEmail,
    inquiryAbout: trimmedInquiryAbout,
    additionalInfo: trimmedBusinessName
      ? `${trimmedAdditionalInfo} | Company: ${trimmedBusinessName}`
      : trimmedAdditionalInfo,
  };

  if (trimmedProductRef) {
    payload.productRef = trimmedProductRef;
  }

  return payload;
}

/**
 * Submits a validated query payload to `POST ${BASEURL}/query/create`.
 */
export async function createQuery(input, httpClient = axios) {
  const payload = buildQueryPayload(input);
  const response = await httpClient.post(`${BASEURL}/query/create`, payload);
  return response.data;
}
