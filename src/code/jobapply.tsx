
"use client";

import {
    useState,
    useEffect,
    useRef,
    type FormEvent,
    type ChangeEvent,
    type CSSProperties,
} from "react";
import { addPropertyControls, ControlType } from "@/deframer";

const JOB_APPLICATION_API_ENDPOINT =
    "https://api.beonlineict.com/api/job-application";

interface Props {
    accent: string;
    text: string;
    border: string;
    background: string;
    radius: number;
    font: any;
    style?: CSSProperties;
}

interface FormValues {
    fullName: string;
    email: string;
    phone: string;
    position: string;
    cv: File | null;
    coverLetter: File | null;
    consent: boolean;
}

const initialValues: FormValues = {
    fullName: "",
    email: "",
    phone: "",
    position: "",
    cv: null,
    coverLetter: null,
    consent: false,
};

export default function JobApplicationForm(props: Props) {
    const {
        accent,
        text,
        border,
        background,
        radius,
        font,
        style,
    } = props;

    const [values, setValues] = useState<FormValues>(initialValues);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const positionFromUrl = params.get("position");

        const hashPositions: Record<string, string> = {
            "#it-support-engineer": "IT Support Engineer",
            "#it-support-intern": "IT Support Intern",
        };

        const selectedPosition =
            positionFromUrl ||
            hashPositions[window.location.hash] ||
            "";

        if (selectedPosition) {
            setValues((previous) => ({
                ...previous,
                position: selectedPosition,
            }));
        }
    }, []);

    const updateField = (
        field: keyof FormValues,
        value: string | boolean | File | null
    ) => {
        setValues((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleFileChange = (
        event: ChangeEvent<HTMLInputElement>,
        field: "cv" | "coverLetter"
    ) => {
        const file = event.target.files?.[0] || null;

        if (!file) {
            updateField(field, null);
            return;
        }

        if (file.type !== "application/pdf") {
            setError("Please upload PDF files only.");
            event.target.value = "";
            updateField(field, null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Each document must be smaller than 5 MB.");
            event.target.value = "";
            updateField(field, null);
            return;
        }

        setError("");
        updateField(field, file);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (
            !values.fullName.trim() ||
            !values.email.trim() ||
            !values.phone.trim() ||
            !values.position.trim()
        ) {
            setError("Please complete all required fields.");
            return;
        }

        if (!values.cv || !values.coverLetter) {
            setError("Please upload both your CV and cover letter.");
            return;
        }

        if (!values.consent) {
            setError("Please agree to the data privacy consent.");
            return;
        }

        const formData = new FormData();

        formData.append("fullName", values.fullName.trim());
        formData.append("email", values.email.trim());
        formData.append("phone", values.phone.trim());
        formData.append("position", values.position.trim());
        formData.append("cv", values.cv);
        formData.append("coverLetter", values.coverLetter);
        formData.append("consent", "Yes");

        setLoading(true);

        try {
            const response = await fetch(JOB_APPLICATION_API_ENDPOINT, {
                method: "POST",
                body: formData,
            });

            const result = await response.json().catch(() => null);

            if (!response.ok) {
                const validationMessage = result?.errors
                    ? Object.values(result.errors).flat().join(" ")
                    : result?.message;

                throw new Error(
                    validationMessage ||
                    "Unable to submit your application. Please try again."
                );
            }

            if (result?.success !== true) {
                throw new Error(
                    result?.message || "Application submission failed."
                );
            }

            setSuccess(
                "Your application has been submitted successfully. Thank you!"
            );

            setValues(initialValues);
            formRef.current?.reset();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputStyle: CSSProperties = {
        width: "100%",
        boxSizing: "border-box",
        padding: "13px 15px",
        border: `1px solid ${border}`,
        borderRadius: radius,
        backgroundColor: "#FFFFFF",
        color: text,
        fontFamily: font?.fontFamily || "Inter, sans-serif",
        fontSize: "15px",
        outline: "none",
    };

    const labelStyle: CSSProperties = {
        display: "block",
        marginBottom: "8px",
        color: text,
        fontSize: "14px",
        fontWeight: 600,
    };

    const fieldStyle: CSSProperties = {
        marginBottom: "20px",
    };

    const buttonStyle: CSSProperties = {
        width: "100%",
        padding: "15px 20px",
        border: "none",
        borderRadius: radius,
        backgroundColor: accent,
        color: "#FFFFFF",
        fontSize: "15px",
        fontWeight: 600,
        cursor: loading ? "not-allowed" : "pointer",
        opacity: loading ? 0.7 : 1,
    };

    return (
        <div
            style={{
                width: "100%",
                padding: "24px",
                boxSizing: "border-box",
                borderRadius: radius,
                backgroundColor: background,
                color: text,
                fontFamily: font?.fontFamily || "Inter, sans-serif",
                ...style,
            }}
        >
            <form ref={formRef} onSubmit={handleSubmit}>
                <div style={fieldStyle}>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                        style={inputStyle}
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={values.fullName}
                        onChange={(e) =>
                            updateField("fullName", e.target.value)
                        }
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                        style={inputStyle}
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={values.email}
                        onChange={(e) =>
                            updateField("email", e.target.value)
                        }
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label style={labelStyle}>Phone Number *</label>
                    <input
                        style={inputStyle}
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={values.phone}
                        onChange={(e) =>
                            updateField("phone", e.target.value)
                        }
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label style={labelStyle}>Position Applying For *</label>
                    <input
                        style={inputStyle}
                        type="text"
                        name="position"
                        placeholder="Enter the position"
                        value={values.position}
                        onChange={(e) =>
                            updateField("position", e.target.value)
                        }
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label style={labelStyle}>Upload CV (PDF) *</label>
                    <input
                        style={inputStyle}
                        type="file"
                        name="cv"
                        accept=".pdf,application/pdf"
                        onChange={(e) => handleFileChange(e, "cv")}
                        required
                    />
                    <small style={{ color: text, opacity: 0.7 }}>
                        PDF only. Maximum size: 5 MB.
                    </small>
                </div>

                <div style={fieldStyle}>
                    <label style={labelStyle}>
                        Upload Cover Letter (PDF) *
                    </label>
                    <input
                        style={inputStyle}
                        type="file"
                        name="coverLetter"
                        accept=".pdf,application/pdf"
                        onChange={(e) => handleFileChange(e, "coverLetter")}
                        required
                    />
                    <small style={{ color: text, opacity: 0.7 }}>
                        PDF only. Maximum size: 5 MB.
                    </small>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        marginBottom: "22px",
                    }}
                >
                    <input
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) =>
                            updateField("consent", e.target.checked)
                        }
                        required
                        style={{
                            marginTop: "4px",
                            accentColor: accent,
                        }}
                    />

                    <label
                        style={{
                            color: text,
                            fontSize: "13px",
                            lineHeight: 1.5,
                        }}
                    >
                        I agree that BeOnline ICT Solutions PLC may process
                        my personal information for recruitment purposes.
                    </label>
                </div>

                {error && (
                    <div
                        role="alert"
                        style={{
                            color: "#B42318",
                            backgroundColor: "#FEE4E2",
                            padding: "12px",
                            borderRadius: radius,
                            marginBottom: "16px",
                            fontSize: "14px",
                        }}
                    >
                        {error}
                    </div>
                )}

                {success && (
                    <div
                        role="status"
                        style={{
                            color: "#067647",
                            backgroundColor: "#D1FADF",
                            padding: "12px",
                            borderRadius: radius,
                            marginBottom: "16px",
                            fontSize: "14px",
                        }}
                    >
                        {success}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={buttonStyle}
                >
                    {loading ? "Submitting..." : "Submit Application"}
                </button>
            </form>
        </div>
    );
}

JobApplicationForm.defaultProps = {
    accent: "rgb(21, 158, 174)",
    background: "rgb(242, 247, 251)",
    border: "rgb(199, 213, 223)",
    radius: 12,
    text: "rgb(16, 46, 73)",
};

addPropertyControls(JobApplicationForm, {
    accent: {
        type: ControlType.Color,
        title: "Accent",
    },
    background: {
        type: ControlType.Color,
        title: "Background",
    },
    border: {
        type: ControlType.Color,
        title: "Border",
    },
    radius: {
        type: ControlType.Number,
        title: "Radius",
        min: 0,
        max: 30,
    },
    text: {
        type: ControlType.Color,
        title: "Text",
    },
});
