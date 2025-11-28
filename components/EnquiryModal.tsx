"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
  }) => Promise<void>; // Now async to handle real submission
  planTitle?: string;
}

type SubmitState = "idle" | "submitting" | "success" | "error";

const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  planTitle,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.message.trim())
      newErrors.message = "Please write your message";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState("submitting");
    setServerMessage("");

    try {
      await onSubmit(formData); // Your real API call
      setSubmitState("success");
      setTimeout(() => {
        onClose();
        // Reset after closing
        setTimeout(() => {
          setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
          setSubmitState("idle");
        }, 300);
      }, 2800);
    } catch (error) {
      setSubmitState("error");
      setServerMessage("Oops! Something went wrong. Please try again.");
    }
  };

  useEffect(() => {
    if (isOpen) {
      setSubmitState("idle");
      setServerMessage("");
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Success Overlay */}
        {submitState === "success" && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur z-50 flex flex-col items-center justify-center p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Thank You, {formData.firstName}!
            </h3>
            <p className="text-gray-600 max-w-xs">
              Your enquiry has been sent successfully. We'll contact you within 24 hours.
            </p>
          </div>
        )}

        {/* Error Overlay */}
        {submitState === "error" && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur z-50 flex flex-col items-center justify-center p-8 text-center">
            <XCircle className="w-20 h-20 text-red-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Submission Failed</h3>
            <p className="text-gray-600 mb-6">{serverMessage}</p>
            <button
              onClick={() => setSubmitState("idle")}
              className="px-6 py-3 bg-[#002D42] text-white rounded-lg font-medium hover:bg-[#00394d] transition"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-[#002D42]/5 to-transparent">
          <h2 className="text-2xl font-bold text-gray-900">
            Enquiry for{" "}
            <span className="text-[#002D42]">{planTitle || "Selected Plan"}</span>
          </h2>
          <button
            onClick={onClose}
            className="text-3xl font-light text-gray-500 hover:text-gray-700 transition"
            aria-label="Close modal"
            disabled={submitState === "submitting"}
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* First Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="John"
              disabled={submitState === "submitting"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002D42] transition disabled:bg-gray-50"
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Doe"
              disabled={submitState === "submitting"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002D42] transition disabled:bg-gray-50"
            />
            {errors.lastName && (
              <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john.doe@example.com"
              disabled={submitState === "submitting"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002D42] transition disabled:bg-gray-50"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              disabled={submitState === "submitting"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002D42] transition disabled:bg-gray-50"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Message <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project or how we can help you..."
              disabled={submitState === "submitting"}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#002D42] transition resize-none disabled:bg-gray-50"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">{errors.message}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-6">
            <button
              type="submit"
              disabled={submitState === "submitting"}
              className="flex-1 bg-[#002D42] text-white font-semibold py-3.5 rounded-lg hover:bg-[#00394d] transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitState === "submitting" ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                "Send Enquiry"
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={submitState === "submitting"}
              className="flex-1 bg-gray-100 text-gray-800 font-semibold py-3.5 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnquiryModal;