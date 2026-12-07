
"use client";

import { startTransition, useCallback, useMemo, useState } from "react";
import type { CSSProperties, ChangeEvent, FormEvent } from "react";
import { addPropertyControls, ControlType } from "@/deframer";

interface MyComponentProps {
  mode?: string;
  endpoint?: string;
  accent?: string;
  text?: string;
  border?: string;
  background?: string;
  radius?: number;
  font?: any;
  style?: CSSProperties;
}

type Field = {
  key: string;
  label: string;
  required?: boolean;
  kind?: string;
  options?: string[];
};

const CONTACT_API_ENDPOINT = "https://api.beonlineict.com/api/contact";
const PARTNER_API_ENDPOINT = "https://api.beonlineict.com/api/partner";
const JOB_APPLICATION_API_ENDPOINT = "https://api.beonlineict.com/api/job-application";

function PublicApplicationForm(
  props: MyComponentProps & {
    [
      ControlDefaultKey in "mode" | "endpoint" | "accent" | "text" | "border" | "background" | "radius"
    ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  },
) {
  const { mode, endpoint, accent, text, border, background, radius, font, style } = props;

  const formMode = (mode || "contact").toLowerCase();
  const isCareers = formMode === "careers";
  const isPartner = formMode === "partner";
  const isContact = formMode === "contact";

  const [values, setValues] = useState<Record<string, string>>(() => ({
    position:
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("position") ||
          (window.location.hash === "#it-support-engineer"
            ? "IT Support Engineer"
            : window.location.hash === "#it-support-intern"
              ? "IT Support Intern"
              : "")
        : "",
  }));

  const [selectedCV, setSelectedCV] = useState<File | null>(null);
  const [selectedCoverLetter, setSelectedCoverLetter] = useState<File | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<File | null>(null);
  const [selectedPartnerFile, setSelectedPartnerFile] = useState<File | null>(null);

  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | "">("");
  const [focusedField, setFocusedField] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fields: Field[] = isCareers
    ? [
        {
          key: "position",
          label: "Position applied for",
          required: true,
          kind: "position",
        },
        { key: "fullName", label: "Full name", required: true },
        {
          key: "email",
          label: "Email address",
          required: true,
          kind: "email",
        },
        {
          key: "phone",
          label: "Phone number (include country code)",
          required: true,
          kind: "tel",
        },
        {
          key: "location",
          label: "Current location",
          required: true,
        },
        {
          key: "education",
          label: "Highest education level",
          required: true,
          kind: "select",
          options: [
            "High school",
            "TVET / Diploma",
            "Bachelor's degree",
            "Master's degree",
            "PhD",
            "Other",
          ],
        },
        {
          key: "study",
          label: "Field of study",
          required: true,
        },
        {
          key: "experience",
          label: "Relevant work experience",
          required: true,
          kind: "textarea",
        },
        {
          key: "skills",
          label: "Relevant skills",
          required: true,
          kind: "textarea",
        },
        {
          key: "motivation",
          label: "Short motivation statement",
          required: true,
          kind: "textarea",
        },
        {
          key: "linkedin",
          label: "Portfolio or LinkedIn URL (optional)",
          kind: "url",
        },
      ]
    : isPartner
      ? [
          {
            key: "companyName",
            label: "Company or organization name",
            required: true,
          },
          {
            key: "website",
            label: "Company website (optional)",
            kind: "url",
          },
          {
            key: "countryCity",
            label: "Country and city of registration or operation",
            required: true,
          },
          {
            key: "address",
            label: "Business address",
            required: true,
            kind: "textarea",
          },
          {
            key: "businessEmail",
            label: "Business email address",
            required: true,
            kind: "email",
          },
          {
            key: "contactName",
            label: "Contact person's full name",
            required: true,
          },
          {
            key: "contactTitle",
            label: "Contact person's position or job title",
            required: true,
          },
          {
            key: "businessPhone",
            label: "Business phone number (include country code)",
            required: true,
            kind: "tel",
          },
          {
            key: "industry",
            label: "Type of organization or industry",
            required: true,
          },
          {
            key: "category",
            label: "Partnership category",
            required: true,
            kind: "select",
            options: [
              "Technology reseller",
              "Systems integrator",
              "Distributor",
              "Service delivery partner",
              "Strategic partner",
              "Other",
            ],
          },
          {
            key: "technologies",
            label: "Products, services, or technologies you specialize in",
            required: true,
            kind: "textarea",
          },
          {
            key: "value",
            label: "Proposed partnership and mutual business value",
            required: true,
            kind: "textarea",
          },
          {
            key: "certifications",
            label:
              "Relevant certifications, vendor authorizations, or existing technology partnerships (optional)",
            kind: "textarea",
          },
        ]
      : [
          { key: "name", label: "Name", required: true },
          {
            key: "email",
            label: "Email",
            required: true,
            kind: "email",
          },
          {
            key: "phone",
            label: "Phone",
            required: true,
            kind: "tel",
          },
          { key: "company", label: "Company", required: true },
          {
            key: "focusField",
            label: "Service interest",
            required: true,
          },
          {
            key: "message",
            label: "How can we help?",
            required: true,
            kind: "textarea",
          },
        ];

  const title = isCareers
    ? "Job application"
    : isPartner
      ? "Company partnership enquiry"
      : "Contact BeOnline";

  const consentText = isCareers
    ? "I consent to the processing of my application information. *"
    : isPartner
      ? "I consent to the processing of this business information. *"
      : "I consent to being contacted regarding this request. *";

  const applicationNotice = isCareers
    ? "Complete the fields below and attach your CV, cover letter, and educational certificate as PDF files. Each file must be 5MB or smaller."
    : isPartner
      ? "Tell us about your organization and the partnership you would like to explore."
      : "Send BeOnline your enquiry and our team can follow up with you.";

  const baseInputStyle = useMemo(
    () => ({
      width: "100%",
      minHeight: 44,
      border: "1px solid " + border,
      borderRadius: radius,
      padding: "10px 12px",
      outline: "none",
      color: text,
      background: "#FFFFFF",
      boxSizing: "border-box" as const,
      fontSize: "clamp(15px, 1vw, 16px)",
      fontWeight: font?.fontWeight,
      fontFamily: "Inter, Arial, sans-serif",
      fontStyle: font?.fontStyle,
      letterSpacing: font?.letterSpacing,
      lineHeight: 1.6,
    }),
    [border, radius, text, font],
  );

  const getFieldStyle = useCallback(
    (fieldName: string) => ({
      ...baseInputStyle,
      border: "1px solid " + (errors[fieldName] ? "#C43737" : border),
      boxShadow:
        focusedField === fieldName
          ? "0 0 0 3px rgba(21,158,174,0.18)"
          : "none",
    }),
    [baseInputStyle, border, errors, focusedField],
  );

  const fieldId = (key: string) => "beonline-" + formMode + "-" + key;

  const setValue = (key: string, value: string) => {
    startTransition(() => {
      setValues((current) => ({
        ...current,
        [key]: value,
      }));
    });

    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const validate = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    for (const field of fields) {
      const value = (values[field.key] || "").trim();

      if (field.required && !value) {
        nextErrors[field.key] = field.label + " is required.";
      }

      if (field.kind === "email" && value && !emailRegex.test(value)) {
        nextErrors[field.key] = "Please enter a valid email address.";
      }

      if (field.kind === "url" && value) {
        try {
          new URL(value);
        } catch {
          nextErrors[field.key] =
            "Please enter a valid URL, including https://.";
        }
      }
    }

    const documents = isCareers
      ? [
          {
            key: "cv",
            label: "CV or resume",
            file: selectedCV,
          },
          {
            key: "coverLetter",
            label: "cover letter",
            file: selectedCoverLetter,
          },
          {
            key: "certificate",
            label: "educational certificate",
            file: selectedCertificate,
          },
        ]
      : [];

    for (const document of documents) {
      if (!document.file) {
        nextErrors[document.key] =
          `Please upload your ${document.label} PDF.`;
        continue;
      }

      const file = document.file;
      const isPdf =
        file.name.toLowerCase().endsWith(".pdf") &&
        (!file.type || file.type === "application/pdf");

      if (!isPdf) {
        nextErrors[document.key] = "Please upload a PDF file.";
      } else if (file.size > 5 * 1024 * 1024) {
        nextErrors[document.key] = "File must be 5MB or smaller.";
      }
    }

    if (isPartner && selectedPartnerFile) {
      const file = selectedPartnerFile;
      const isPdf =
        file.name.toLowerCase().endsWith(".pdf") &&
        (!file.type || file.type === "application/pdf");

      if (!isPdf) {
        nextErrors.partnerDocument = "Please upload a PDF file.";
      } else if (file.size > 5 * 1024 * 1024) {
        nextErrors.partnerDocument = "File must be 5MB or smaller.";
      }
    }

    if (!consent) {
      nextErrors.consent = "Consent is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [
    fields,
    values,
    isCareers,
    isPartner,
    selectedCV,
    selectedCoverLetter,
    selectedCertificate,
    selectedPartnerFile,
    consent,
  ]);

  const renderDocumentUpload = (
    key: string,
    label: string,
    file: File | null,
    setFile: (file: File | null) => void,
    required = true,
  ) => {
    const id = fieldId(key);

    return (
      <label
        key={key}
        htmlFor={id}
        style={{
          gridColumn: "1 / -1",
          display: "grid",
          gap: 6,
          minWidth: 0,
          fontWeight: 500,
        }}
      >
        {label}
        {required ? " *" : " (optional)"}
        {" (PDF, maximum 5MB)"}

        <input
          id={id}
          name={key}
          type="file"
          accept=".pdf,application/pdf"
          required={required}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? id + "-error" : undefined}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            setFile(event.target.files?.[0] || null);

            setErrors((current) => {
              const next = { ...current };
              delete next[key];
              return next;
            });
          }}
          style={{
            ...baseInputStyle,
            padding: 8,
            background: "#FFFFFF",
          }}
        />

        {file && (
          <span
            style={{
              fontSize: 13,
              lineHeight: 1.5,
              fontWeight: 400,
            }}
          >
            Selected: {file.name}
          </span>
        )}

        {errors[key] && (
          <span
            id={id + "-error"}
            role="alert"
            style={{
              color: "#B42318",
              fontSize: 13,
              fontWeight: 400,
            }}
          >
            {errors[key]}
          </span>
        )}
      </label>
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formElement = event.currentTarget;

    // Other code...

    setFeedback("");
    setFeedbackType("");

    if (!validate()) {
      setFeedbackType("error");
      setFeedback(
        "Please correct the highlighted fields before submitting.",
      );
      return;
    }

    // Use the existing endpoint for each form mode.
    const effectiveEndpoint = isCareers
      ? JOB_APPLICATION_API_ENDPOINT
      : isContact
        ? CONTACT_API_ENDPOINT
        : PARTNER_API_ENDPOINT;

    const formData = new FormData();

    // Send the text fields using the names expected by the Laravel controller.
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, value.trim());
    });

    formData.append("consent", consent ? "Yes" : "No");

    // Careers: attach all three required PDF documents.
    if (isCareers) {
      if (selectedCV) {
        formData.append("cv", selectedCV);
      }

      if (selectedCoverLetter) {
        formData.append("coverLetter", selectedCoverLetter);
      }

      if (selectedCertificate) {
        formData.append("certificate", selectedCertificate);
      }
    }

    // Partner: preserve the existing optional document upload.
    if (isPartner && selectedPartnerFile) {
      formData.append("partnerDocument", selectedPartnerFile);
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(effectiveEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        if (result?.errors) {
          const serverErrors: Record<string, string> = {};

          Object.entries(result.errors).forEach(([key, messages]) => {
            const frontendKey =
              key === "company_name"
                ? "companyName"
                : key === "country_city"
                  ? "countryCity"
                  : key === "business_email"
                    ? "businessEmail"
                    : key === "contact_name"
                      ? "contactName"
                      : key === "contact_title"
                        ? "contactTitle"
                        : key === "business_phone"
                          ? "businessPhone"
                          : key;

            serverErrors[frontendKey] = Array.isArray(messages)
              ? String(messages[0])
              : String(messages);
          });

          setErrors((current) => ({
            ...current,
            ...serverErrors,
          }));

          throw new Error(
            "Please check the highlighted fields and try again.",
          );
        }

        throw new Error(
          result?.message ||
            "The submission could not be completed. Please try again.",
        );
      }

      setFeedbackType("success");

      if (isCareers) {
        setFeedback(
          result.email_notification_sent === false
            ? "Your application has been saved successfully, but the email notification could not be sent. Please contact contact@beonlineict.com."
            : "Your job application has been submitted successfully! Our team will review it and get in touch.",
        );
      } else if (isPartner) {
        setFeedback(
          result.email_notification_sent === false
            ? "Your partnership enquiry has been received and saved. Our team will follow up with you."
            : "Your partnership enquiry has been submitted successfully. Our team will review it and get in touch.",
        );
      } else {
        setFeedback(
          result.email_notification_sent === false
            ? "Your message has been received and saved. Our team will follow up with you."
            : "Thank you! Your message has been submitted successfully. Our team will get back to you.",
        );
      }

      // Reset the form after a successful submission.
      setValues(isCareers ? { position: values.position || "" } : {});
      setConsent(false);
      setSelectedCV(null);
      setSelectedCoverLetter(null);
      setSelectedCertificate(null);
      setSelectedPartnerFile(null);
      setErrors({});

      const fileInputs =
    formElement.querySelectorAll<HTMLInputElement>(
        'input[type="file"]',
    );

      fileInputs.forEach((input) => {
        input.value = "";
      });
    } catch (error) {
      console.error("Form submission error:", error);

      setFeedbackType("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      style={{
        ...style,
        position: "relative",
        width: "100%",
        minWidth: 0,
        minHeight: "fit-content",
        background,
        color: text,
        border: "1px solid " + border,
        borderRadius: radius,
        padding: 20,
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
        gap: 16,
        boxSizing: "border-box",
        fontSize: "clamp(15px, 1vw, 16px)",
        fontFamily: "Inter, Arial, sans-serif",
        lineHeight: 1.6,
      }}
      onSubmit={handleSubmit}
      aria-label={title}
      noValidate
    >
      {!isContact && (
        <div
          style={{
            gridColumn: "1 / -1",
            display: "grid",
            gap: 8,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: text,
              fontSize: "clamp(22px, 2.2vw, 24px)",
              lineHeight: 1.2,
              fontWeight: 600,
            }}
          >
            {title}
          </h2>

          <p
            style={{
              margin: 0,
              color: text,
              fontSize: 14,
              fontWeight: 400,
              lineHeight: 1.6,
            }}
          >
            {applicationNotice}
          </p>
        </div>
      )}

      {fields.map((field) => {
        const id = fieldId(field.key);

        const common = {
          id,
          name: field.key,
          required: Boolean(field.required),
          "aria-invalid": Boolean(errors[field.key]),
          "aria-describedby": errors[field.key]
            ? id + "-error"
            : undefined,
          value: values[field.key] || "",
          onChange: (
            event: ChangeEvent<
              HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
            >,
          ) => setValue(field.key, event.target.value),
          onFocus: () =>
            startTransition(() => setFocusedField(field.key)),
          onBlur: () =>
            startTransition(() => setFocusedField("")),
          style: getFieldStyle(field.key),
        };

        return (
          <label
            key={field.key}
            htmlFor={id}
            style={{
              display: "grid",
              gap: 6,
              minWidth: 0,
              gridColumn:
                field.kind === "textarea" || field.key === "position"
                  ? "1 / -1"
                  : undefined,
              fontWeight: 500,
            }}
          >
            {field.label}
            {field.required ? " *" : ""}

            {field.kind === "textarea" ? (
              <textarea {...common} rows={4} />
            ) : field.kind === "select" ? (
              <select {...common}>
                <option value="">Select an option</option>

                {(field.options || []).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={
                  field.kind === "position"
                    ? "text"
                    : field.kind || "text"
                }
                readOnly={field.kind === "position"}
                autoComplete={
                  field.key === "email" ||
                  field.key === "businessEmail"
                    ? "email"
                    : field.key === "phone" ||
                        field.key === "businessPhone"
                      ? "tel"
                      : undefined
                }
              />
            )}

            {errors[field.key] && (
              <span
                id={id + "-error"}
                role="alert"
                style={{
                  color: "#B42318",
                  fontSize: 13,
                  fontWeight: 400,
                  lineHeight: 1.5,
                }}
              >
                {errors[field.key]}
              </span>
            )}
          </label>
        );
      })}

      {isCareers && (
        <>
          {renderDocumentUpload(
            "cv",
            "CV or Resume",
            selectedCV,
            setSelectedCV,
          )}

          {renderDocumentUpload(
            "coverLetter",
            "Cover Letter",
            selectedCoverLetter,
            setSelectedCoverLetter,
          )}

          {renderDocumentUpload(
            "certificate",
            "Educational Certificate",
            selectedCertificate,
            setSelectedCertificate,
          )}
        </>
      )}

      {isPartner && (
        <>
          {renderDocumentUpload(
            "partnerDocument",
            "Company profile or supporting document",
            selectedPartnerFile,
            setSelectedPartnerFile,
            false,
          )}
        </>
      )}

      <label
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
          fontWeight: 400,
        }}
      >
        <input
          type="checkbox"
          required
          aria-invalid={Boolean(errors.consent)}
          checked={consent}
          onChange={(event) => {
            setConsent(event.target.checked);
            setErrors((current) => {
              const next = { ...current };
              delete next.consent;
              return next;
            });
          }}
        />

        <span>{consentText}</span>
      </label>

      {errors.consent && (
        <div
          role="alert"
          style={{
            gridColumn: "1 / -1",
            color: "#B42318",
            fontSize: 13,
          }}
        >
          {errors.consent}
        </div>
      )}

      <div
        style={{
          gridColumn: "1 / -1",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 14,
        }}
      >
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            border: "none",
            borderRadius: radius,
            padding: "12px 18px",
            background: isSubmitting ? "#7BAEB5" : accent,
            color: "#FFFFFF",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            fontSize: "clamp(15px, 1vw, 16px)",
            fontWeight: 600,
            fontFamily: "inherit",
            opacity: isSubmitting ? 0.8 : 1,
          }}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {isCareers && (
          <a
            href="/careers"
            style={{
              color: accent,
              fontWeight: 600,
            }}
          >
            Back to vacancies
          </a>
        )}
      </div>

      <div
        aria-live="polite"
        role="status"
        style={{
          gridColumn: "1 / -1",
          minHeight: 20,
          color:
            feedbackType === "error"
              ? "#B42318"
              : feedbackType === "success"
                ? "#16803C"
                : text,
          fontSize: 13,
          lineHeight: 1.5,
        }}
      >
        {feedback}
      </div>
    </form>
  );
}

declare namespace PublicApplicationForm {
  type ControlDefaultCheck<
    T extends {
      [
        ControlDefaultKey in "mode" | "endpoint" | "accent" | "text" | "border" | "background" | "radius"
      ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
        ? ControlDefaultValue extends undefined
          ? never
          : ControlDefaultValue
        : never;
    },
  > = T;

  type ControlDefaultValues = ControlDefaultCheck<{
    mode: "contact";
    endpoint: "";
    accent: "#159EAE";
    text: "#102E49";
    border: "#C7D5DF";
    background: "#F2F7FB";
    radius: 12;
  }>;

  let defaultProps: {
    [
      ControlDefaultKey in "mode" | "endpoint" | "accent" | "text" | "border" | "background" | "radius"
    ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  };
}

export { PublicApplicationForm as default };

addPropertyControls(PublicApplicationForm, {
  mode: {
    type: ControlType.Enum,
    options: ["contact", "partner", "careers"],
    optionTitles: ["Contact", "Partner", "Careers"],
    defaultValue: "contact",
    title: "Mode",
  },
  endpoint: {
    type: ControlType.String,
    defaultValue: "",
    title: "Endpoint",
    placeholder: "Not connected",
  },
  accent: {
    type: ControlType.Color,
    defaultValue: "#159EAE",
    title: "Accent",
  },
  text: {
    type: ControlType.Color,
    defaultValue: "#102E49",
    title: "Text",
  },
  border: {
    type: ControlType.Color,
    defaultValue: "#C7D5DF",
    title: "Border",
  },
  background: {
    type: ControlType.Color,
    defaultValue: "#F2F7FB",
    title: "Background",
  },
  radius: {
    type: ControlType.Number,
    defaultValue: 12,
    min: 0,
    max: 40,
    step: 1,
    title: "Radius",
  },
  font: {
    type: ControlType.Font,
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: {
      fontSize: "15px",
      variant: "Medium",
      letterSpacing: "-0.01em",
      lineHeight: "1.3em",
    },
    title: "Font",
  },
});
