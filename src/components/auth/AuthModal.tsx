"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  Plus,
  Smartphone,
  User,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { CropPhotoModal } from "@/components/auth/CropPhotoModal";
import { useAppState } from "@/context/AppStateContext";
import { TAKEN_USERNAMES } from "@/data/mockData";
import type { AuthMethod, AuthStep } from "@/types";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: "signin" | "signup";
}

const SAMPLE_AVATAR_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE4D6"/><stop offset="100%" stop-color="#D8CEFF"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="100" cy="78" r="34" fill="#353241"/><path d="M40 182c6-38 30-56 60-56s54 18 60 56" fill="#353241"/></svg>`
  );

const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_INPUT_LENGTH = 16;
const MAX_PASSWORD_LENGTH = 128;
const MAX_NAME_LENGTH = 40;
const MAX_USERNAME_LENGTH = 30;

function isValidEmail(val: string) {
  const trimmed = val.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_EMAIL_LENGTH) return false;
  const [localPart] = trimmed.split("@");
  if (!localPart || localPart.length > 64) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function isStrongPassword(val: string) {
  return (
    val.length >= 8 &&
    val.length <= MAX_PASSWORD_LENGTH &&
    /[A-Za-z]/.test(val) &&
    /[0-9]/.test(val) &&
    /[^A-Za-z0-9]/.test(val)
  );
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const router = useRouter();
  const { creator, setCreator, setIsAuthenticated } = useAppState();

  const [step, setStep] = useState<AuthStep>("entry");
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");

  // Entry fields
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Password fields
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState(false);

  // OTP fields
  const [otpDigits, setOtpDigits] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpTimer, setOtpTimer] = useState(30);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Profile completion fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [pendingCropUrl, setPendingCropUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (step !== "otp" || otpTimer <= 0) return;
    const id = setTimeout(() => setOtpTimer((t) => Math.max(0, t - 1)), 1000);
    return () => clearTimeout(id);
  }, [step, otpTimer]);

  if (!open) return null;

  const resetErrors = () => {
    setEmailError(null);
    setPhoneError(null);
    setPasswordError(null);
    setOtpError(null);
    setPhotoError(null);
    setUsernameError(null);
  };

  const handleContinueEmail = (e: React.FormEvent) => {
    e.preventDefault();
    resetErrors();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setPassword("");
    setShowPassword(false);
    // Route existing demo account (aanya@example.com) to 3b, new emails to 3c
    const isExisting = trimmed.toLowerCase() === "aanya@example.com";
    setStep(isExisting ? "password-login" : "password-create");
  };

  const handleSendPhoneCode = (e: React.FormEvent) => {
    e.preventDefault();
    resetErrors();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setPhoneError("Please enter a valid mobile number (10–15 digits).");
      return;
    }
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpTimer(30);
    setStep("otp");
  };

  const handleLoginPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (password.trim().toLowerCase() === "wrong" || password.length < 4) {
      setPasswordError("Incorrect password. Try again or reset it.");
      return;
    }
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpTimer(30);
    setStep("otp");
  };

  const handleCreatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (!isStrongPassword(password)) {
      setPasswordError(
        "Password must be 8+ characters and include a letter, a number, and a symbol."
      );
      return;
    }
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpTimer(30);
    setStep("otp");
  };

  const handleOtpChange = (index: number, raw: string) => {
    setOtpError(null);
    const cleaned = raw.replace(/\D/g, "");
    if (cleaned.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < 6; i++) {
        next[i] = cleaned[i] ?? "";
      }
      setOtpDigits(next);
      const focusIdx = Math.min(cleaned.length, 5);
      otpRefs.current[focusIdx]?.focus();
      return;
    }
    const next = [...otpDigits];
    next[index] = cleaned;
    setOtpDigits(next);
    if (cleaned && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    const code = otpDigits.join("");
    if (code.length < 6) return;
    if (code === "000000") {
      setOtpError("That code didn't match. Try again.");
      return;
    }
    setStep("profile-complete");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(
        "This file is too large. Please use a PNG or JPG under 5MB."
      );
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingCropUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleUsernameChange = (val: string) => {
    const clean = val
      .toLowerCase()
      .replace(/[^a-z0-9._]/g, "")
      .slice(0, MAX_USERNAME_LENGTH);
    setUsername(clean);
    if (TAKEN_USERNAMES.has(clean)) {
      setUsernameError("This username is already taken");
    } else {
      setUsernameError(null);
    }
  };

  const handleCompleteProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setPhotoError(null);
    setUsernameError(null);

    const trimmedUser = username.trim().toLowerCase();
    if (trimmedUser.length < 3) {
      setUsernameError("Username must be at least 3 characters.");
      return;
    }
    if (TAKEN_USERNAMES.has(trimmedUser)) {
      setUsernameError("This username is already taken");
      return;
    }
    if (!avatarUrl) {
      setPhotoError("A profile photo is required");
      return;
    }
    if (!firstName.trim() || !lastName.trim() || !username.trim()) return;

    setCreator({
      ...creator,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      email: email.trim() || creator.email,
      phone: phone.trim() || creator.phone,
      avatarUrl,
    });
    setIsAuthenticated(true);
    onClose();
    router.push("/onboarding/website");
  };

  const otpComplete = otpDigits.every((d) => d.length === 1);
  const profileTextReady =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    username.trim().length > 0 &&
    !usernameError;
  const profileFullyReady = profileTextReady && Boolean(avatarUrl);

  const destinationContact =
    authMethod === "phone"
      ? phone || "+91 98765 43210"
      : email || "aanya@example.com";

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-40 flex items-center justify-center bg-white/60 p-4 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-[510px] rounded-[18px] border border-[#E4E4E7] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in">
        {/* Top Navigation Row inside Modal */}
        <div className="flex items-center justify-between">
          {step !== "entry" ? (
            <button
              type="button"
              onClick={() => {
                resetErrors();
                if (step === "recovery-sent") {
                  setStep("recovery-request");
                } else if (step === "recovery-request") {
                  setStep("password-login");
                } else if (step === "profile-complete") {
                  setStep("otp");
                } else {
                  setStep("entry");
                }
              }}
              aria-label="Go back"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#353241] transition-colors hover:bg-[#F4F4F5]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
          ) : (
            <span className="h-8 w-8" />
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#18171D]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* 3a — Entry (Email or Mobile Number) */}
        {step === "entry" && (
          <div className="mt-1">
            <div className="mx-auto h-12 w-12 rounded-full bg-[#E5E7EB]" />
            <h2 className="mt-4 text-center text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Welcome to Creators.app
            </h2>
            <p className="mt-1.5 text-center text-[14px] text-[#6B7280]">
              Please sign in or sign up below.
            </p>

            {authMethod === "email" ? (
              <form onSubmit={handleContinueEmail} className="mt-6">
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="auth-email"
                    className="font-medium text-[#353241]"
                  >
                    Email
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      resetErrors();
                      setAuthMethod("phone");
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-[#353241] transition-opacity hover:opacity-75"
                  >
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Use Mobile Number
                  </button>
                </div>

                <input
                  id="auth-email"
                  type="text"
                  inputMode="email"
                  maxLength={MAX_EMAIL_LENGTH}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="you@example.com"
                  className={`mt-2 h-12 w-full rounded-[8px] border bg-white px-3.5 text-[15px] text-[#18171D] outline-none transition-colors placeholder:text-[#9CA3AF] ${
                    emailError
                      ? "border-[#DB332E] focus:border-[#DB332E]"
                      : "border-[#E4E4E7] focus:border-[#18171D]"
                  }`}
                />

                {emailError && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {emailError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!email.trim()}
                  className={`mt-4 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                    email.trim()
                      ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                      : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
                  }`}
                >
                  Continue with Email
                </button>
              </form>
            ) : (
              <form onSubmit={handleSendPhoneCode} className="mt-6">
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="auth-phone"
                    className="font-medium text-[#353241]"
                  >
                    Mobile number
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      resetErrors();
                      setAuthMethod("email");
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-[#353241] transition-opacity hover:opacity-75"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Use Email
                  </button>
                </div>

                <input
                  id="auth-phone"
                  type="tel"
                  maxLength={MAX_PHONE_INPUT_LENGTH}
                  value={phone}
                  onChange={(e) => {
                    const sanitized = e.target.value.replace(/[^0-9+\-\s()]/g, "");
                    setPhone(sanitized);
                    if (phoneError) setPhoneError(null);
                  }}
                  placeholder="+91 00000 00000"
                  className={`mt-2 h-12 w-full rounded-[8px] border bg-white px-3.5 text-[15px] text-[#18171D] outline-none transition-colors placeholder:text-[#9CA3AF] ${
                    phoneError
                      ? "border-[#DB332E] focus:border-[#DB332E]"
                      : "border-[#E4E4E7] focus:border-[#18171D]"
                  }`}
                />

                {phoneError && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {phoneError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!phone.trim()}
                  className={`mt-4 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                    phone.trim()
                      ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                      : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
                  }`}
                >
                  Send Code
                </button>
              </form>
            )}

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E4E4E7]" />
              <span className="text-[12px] text-[#9CA3AF]">or</span>
              <div className="h-px flex-1 bg-[#E4E4E7]" />
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setStep("profile-complete")}
                className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Sign in with Google
              </button>

              <button
                type="button"
                onClick={() => setStep("profile-complete")}
                className="flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] border border-[#E4E4E7] bg-white text-[14px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
                </svg>
                Sign in with Apple
              </button>
            </div>
          </div>
        )}

        {/* 3b — Continue with Email (Existing Account) */}
        {step === "password-login" && (
          <form onSubmit={handleLoginPassword} className="mt-2">
            <div className="flex items-center justify-between rounded-[8px] bg-[#F4F4F5] px-3.5 py-2.5 text-[14px]">
              <span className="truncate font-medium text-[#18171D]">
                {email || "aanya@example.com"}
              </span>
              <button
                type="button"
                onClick={() => setStep("entry")}
                className="ml-3 shrink-0 text-[13px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171D]"
              >
                Edit
              </button>
            </div>

            <h2 className="mt-5 text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Enter your password
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Welcome back! Enter your password to continue.
            </p>

            <div className="relative mt-5">
              <input
                type={showPassword ? "text" : "password"}
                maxLength={MAX_PASSWORD_LENGTH}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError(null);
                }}
                placeholder="Enter your password"
                className={`h-12 w-full rounded-[8px] border bg-white pr-11 pl-3.5 text-[15px] text-[#18171D] outline-none transition-colors placeholder:text-[#9CA3AF] ${
                  passwordError
                    ? "border-[#DB332E] focus:border-[#DB332E]"
                    : "border-[#E4E4E7] focus:border-[#18171D]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] hover:text-[#18171D]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.75} />
                )}
              </button>
            </div>

            {passwordError && (
              <p className="mt-1.5 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                {passwordError}
              </p>
            )}

            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setPasswordError(null);
                  setStep("recovery-request");
                }}
                className="text-[13px] font-medium text-[#353241] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={!password}
              className={`mt-5 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                password
                  ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                  : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              Log In
            </button>
          </form>
        )}

        {/* 3b-recovery-1 — Reset Password */}
        {step === "recovery-request" && (
          <div className="mt-2">
            <div className="flex items-center justify-between rounded-[8px] bg-[#F4F4F5] px-3.5 py-2.5 text-[14px]">
              <span className="truncate font-medium text-[#18171D]">
                {email || "aanya@example.com"}
              </span>
              <button
                type="button"
                onClick={() => setStep("entry")}
                className="ml-3 shrink-0 text-[13px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171D]"
              >
                Edit
              </button>
            </div>

            <h2 className="mt-5 text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Reset your password
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              We&apos;ll send a reset link to the email above.
            </p>

            <button
              type="button"
              onClick={() => {
                setResendNotice(false);
                setStep("recovery-sent");
              }}
              className="mt-6 h-12 w-full rounded-[8px] bg-[#18171D] text-[15px] font-medium text-white transition-colors hover:bg-[#2a2933]"
            >
              Send Reset Link
            </button>
          </div>
        )}

        {/* 3b-recovery-2 — Check Your Inbox */}
        {step === "recovery-sent" && (
          <div className="mt-2">
            <div className="flex items-center justify-between rounded-[8px] bg-[#F4F4F5] px-3.5 py-2.5 text-[14px]">
              <span className="truncate font-medium text-[#18171D]">
                {email || "aanya@example.com"}
              </span>
              <button
                type="button"
                onClick={() => setStep("entry")}
                className="ml-3 shrink-0 text-[13px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171D]"
              >
                Edit
              </button>
            </div>

            <h2 className="mt-5 text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Check your inbox
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              We&apos;ve sent a password reset link to{" "}
              <span className="font-medium text-[#18171D]">
                {email || "aanya@example.com"}
              </span>
              .
            </p>

            <button
              type="button"
              onClick={() => setStep("password-login")}
              className="mt-6 h-12 w-full rounded-[8px] bg-[#18171D] text-[15px] font-medium text-white transition-colors hover:bg-[#2a2933]"
            >
              Back to Log In
            </button>

            <p className="mt-4 text-center text-[13px] text-[#6B7280]">
              Didn&apos;t get it?{" "}
              <button
                type="button"
                onClick={() => setResendNotice(true)}
                className="font-medium text-[#18171D] underline underline-offset-2"
              >
                {resendNotice ? "Link resent!" : "Resend link"}
              </button>
            </p>
          </div>
        )}

        {/* 3c — Continue with Email (New Account) */}
        {step === "password-create" && (
          <form onSubmit={handleCreatePassword} className="mt-2">
            <div className="flex items-center justify-between rounded-[8px] bg-[#F4F4F5] px-3.5 py-2.5 text-[14px]">
              <span className="truncate font-medium text-[#18171D]">
                {email || "new.creator@example.com"}
              </span>
              <button
                type="button"
                onClick={() => setStep("entry")}
                className="ml-3 shrink-0 text-[13px] font-medium text-[#353241] underline underline-offset-2 hover:text-[#18171D]"
              >
                Edit
              </button>
            </div>

            <h2 className="mt-5 text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Create a password
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              You&apos;re creating a new Creators.app account.
            </p>

            <div className="relative mt-5">
              <input
                type={showPassword ? "text" : "password"}
                maxLength={MAX_PASSWORD_LENGTH}
                value={password}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setPassword(nextVal);
                  if (passwordError && isStrongPassword(nextVal)) {
                    setPasswordError(null);
                  }
                }}
                placeholder="Create a password"
                className={`h-12 w-full rounded-[8px] border bg-white pr-11 pl-3.5 text-[15px] text-[#18171D] outline-none transition-colors placeholder:text-[#9CA3AF] ${
                  passwordError
                    ? "border-[#DB332E] focus:border-[#DB332E]"
                    : "border-[#E4E4E7] focus:border-[#18171D]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] hover:text-[#18171D]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.75} />
                )}
              </button>
            </div>

            {passwordError ? (
              <p className="mt-1.5 flex items-start gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{passwordError}</span>
              </p>
            ) : (
              <p className="mt-2 text-[12px] text-[#6B7280]">
                Use 8+ characters with a mix of letters, numbers &amp; symbols.
              </p>
            )}

            <button
              type="submit"
              disabled={!password}
              className={`mt-5 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                password && !passwordError
                  ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                  : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              Create Account
            </button>
          </form>
        )}

        {/* 3e — OTP Verification */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="mt-2">
            <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Enter verification code
            </h2>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              We sent a 6-digit code to {destinationContact}.
            </p>

            <div className="mt-6 grid grid-cols-6 gap-2 sm:gap-3">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  aria-label={`Verification digit ${idx + 1}`}
                  className={`h-12 w-full rounded-[8px] border bg-white text-center text-[18px] font-semibold text-[#18171D] outline-none transition-colors sm:h-14 ${
                    otpError
                      ? "border-[#DB332E] focus:border-[#DB332E]"
                      : "border-[#E4E4E7] focus:border-[#18171D]"
                  }`}
                />
              ))}
            </div>

            {otpError && (
              <p className="mt-2 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                {otpError}
              </p>
            )}

            <p className="mt-4 text-center text-[13px] text-[#6B7280]">
              Didn&apos;t get a code?{" "}
              {otpTimer > 0 ? (
                <span className="font-medium text-[#353241]">
                  Resend in 00:{String(otpTimer).padStart(2, "0")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setOtpTimer(30)}
                  className="font-medium text-[#18171D] underline underline-offset-2"
                >
                  Resend code
                </button>
              )}
            </p>

            <button
              type="submit"
              disabled={!otpComplete}
              className={`mt-5 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                otpComplete
                  ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                  : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              Verify
            </button>
          </form>
        )}

        {/* 3f — Profile Completion (Creator) */}
        {step === "profile-complete" && (
          <form onSubmit={handleCompleteProfile} className="mt-1">
            <h2 className="text-center text-[22px] font-semibold tracking-[-0.015em] text-[#353241]">
              Complete your profile
            </h2>
            <p className="mt-1 text-center text-[14px] text-[#6B7280]">
              This is how fans will see you.
            </p>

            {/* Avatar Upload */}
            <div className="mt-5 flex flex-col items-center">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#F4F4F5] transition-colors hover:bg-[#EAEAEF] ${
                    photoError ? "ring-2 ring-[#DB332E]" : "border border-[#E4E4E7]"
                  }`}
                >
                  {avatarUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={avatarUrl}
                      alt="Profile avatar"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-9 w-9 text-[#9CA3AF]" strokeWidth={1.5} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Add photo"
                  className="absolute right-0 bottom-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#18171D] text-white shadow-xs transition-transform hover:scale-105"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />

              {avatarUrl ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2 text-[13px] font-medium text-[#353241] hover:underline"
                >
                  Replace Photo
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoError(null);
                    setPendingCropUrl(SAMPLE_AVATAR_SVG);
                  }}
                  className="mt-2 text-[12px] text-[#6B7280] underline decoration-dotted underline-offset-2 hover:text-[#18171D]"
                >
                  Use sample photo
                </button>
              )}

              {photoError && (
                <p className="mt-1.5 flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {photoError}
                </p>
              )}
            </div>

            {/* First + Last Name */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-first-name"
                  className="block text-[13px] font-medium text-[#353241]"
                >
                  First Name
                </label>
                <input
                  id="profile-first-name"
                  type="text"
                  maxLength={MAX_NAME_LENGTH}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-[#E4E4E7] bg-white px-3.5 text-[14px] text-[#18171D] outline-none focus:border-[#18171D] placeholder:text-[#9CA3AF]"
                />
              </div>
              <div>
                <label
                  htmlFor="profile-last-name"
                  className="block text-[13px] font-medium text-[#353241]"
                >
                  Last Name
                </label>
                <input
                  id="profile-last-name"
                  type="text"
                  maxLength={MAX_NAME_LENGTH}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="mt-1.5 h-11 w-full rounded-[8px] border border-[#E4E4E7] bg-white px-3.5 text-[14px] text-[#18171D] outline-none focus:border-[#18171D] placeholder:text-[#9CA3AF]"
                />
              </div>
            </div>

            {/* Username */}
            <div className="mt-3.5">
              <label
                htmlFor="profile-username"
                className="block text-[13px] font-medium text-[#353241]"
              >
                Username
              </label>
              <input
                id="profile-username"
                type="text"
                maxLength={MAX_USERNAME_LENGTH}
                value={username}
                onChange={(e) => handleUsernameChange(e.target.value)}
                placeholder="Choose a username"
                className={`mt-1.5 h-11 w-full rounded-[8px] border bg-white px-3.5 text-[14px] text-[#18171D] outline-none placeholder:text-[#9CA3AF] ${
                  usernameError
                    ? "border-[#DB332E] focus:border-[#DB332E]"
                    : "border-[#E4E4E7] focus:border-[#18171D]"
                }`}
              />

              {usernameError && (
                <div className="mt-1.5 space-y-2">
                  <p className="flex items-center gap-1.5 font-[family-name:var(--font-inter)] text-[12px] text-[#DB332E]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {usernameError}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#6B7280]">
                    <span>Try:</span>
                    {["aanya.kapoor", "aanya_k", "itsaanya"].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleUsernameChange(s)}
                        className="rounded-full border border-[#E4E4E7] bg-[#F7F7F8] px-2.5 py-0.5 font-medium text-[#18171D] hover:border-[#18171D]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-3 text-center text-[13px] text-[#6B7280]">
                creators.app/
                <span className="font-medium text-[#18171D]">
                  {username || "username"}
                </span>
              </p>
            </div>

            <button
              type="submit"
              disabled={!profileTextReady || Boolean(photoError)}
              className={`mt-5 h-12 w-full rounded-[8px] text-[15px] font-medium transition-colors ${
                profileFullyReady && !photoError
                  ? "bg-[#592EFF] text-white hover:bg-[#4922e0]"
                  : profileTextReady && !photoError
                    ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                    : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              Continue
            </button>
          </form>
        )}
      </div>

      {/* Crop Photo Modal */}
      {pendingCropUrl && (
        <CropPhotoModal
          imageUrl={pendingCropUrl}
          onCancel={() => setPendingCropUrl(null)}
          onSave={(cropped) => {
            setAvatarUrl(cropped);
            setPhotoError(null);
            setPendingCropUrl(null);
          }}
        />
      )}
    </div>
  );
}
