import {
  type ContactFormData,
  type ContactFormErrors,
} from "../components/ContactForm";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (data.name.length < 2) {
    errors.name = "contactNameTooShort";
  } else if (data.name.length > 100) {
    errors.name = "contactNameTooLong";
  }
  if (data.email.length === 0) {
    errors.email = "contactEmailRequired";
  } else if (data.email.length > 254) {
    errors.email = "contactEmailTooLong";
  } else if (!emailRegex.test(data.email)) {
    errors.email = "contactEmailInvalid";
  }
  if ((data.company?.length ?? 0) > 100) {
    errors.company = "contactCompanyTooLong";
  }
  if (data.topic === "") {
    errors.topic = "contactTopicRequired";
  }

  if (data.message.length < 10) {
    errors.message = "contactMessageTooShort";
  }
  if (data.message.length > 1000) {
    errors.message = "contactMessageTooLong";
  }

  return errors;
}
