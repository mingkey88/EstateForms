// Updated Login.jsx - Replace your existing Login component with this
import React, { useState } from "react";
import LayoutWrapper from "./components/LayoutWrapper";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin(formData.email);
    }, 1500);
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);

    try {
      // Initialize Google Sign-In
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: "YOUR_GOOGLE_CLIENT_ID.googleusercontent.com",
          callback: handleGoogleCallback,
        });

        window.google.accounts.id.prompt((notification) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            window.google.accounts.id.renderButton(
              document.getElementById("google-signin-button"),
              { theme: "outline", size: "large" }
            );
          }
        });
      } else {
        // Fallback - simulate Google sign-in for demo
        setTimeout(() => {
          setIsGoogleLoading(false);
          onLogin("google-user@gmail.com");
        }, 1500);
      }
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      setIsGoogleLoading(false);
      setTimeout(() => {
        onLogin("google-user@gmail.com");
      }, 1000);
    }
  };

  const handleGoogleCallback = (response) => {
    setIsGoogleLoading(false);

    try {
      const payload = JSON.parse(atob(response.credential.split(".")[1]));
      onLogin(payload.email);
    } catch (error) {
      console.error("Error decoding Google token:", error);
      onLogin("google-user@gmail.com");
    }
  };

  return (
    <LayoutWrapper
      title="CEA Compliance Portal"
      subtitle="Sign in to access your professional dashboard"
    >
      <form
        style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        onSubmit={handleSubmit}
      >
        <div>
          <label
            htmlFor="email"
            style={{
              display: "block",
              fontSize: "0.875rem",
              fontWeight: "500",
              color: "#374151",
              marginBottom: "0.5rem",
            }}
          >
            Email address
          </label>
          <div>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? "error" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            style={{
              display: "block",
              fontSize: "0.875rem",
              fontWeight: "500",
              color: "#374151",
              marginBottom: "0.5rem",
            }}
          >
            Password
          </label>
          <div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleInputChange}
              className={`form-input ${errors.password ? "error" : ""}`}
              placeholder="Enter your password"
            />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              style={{
                width: "1rem",
                height: "1rem",
                marginRight: "0.5rem",
              }}
            />
            <label
              htmlFor="remember-me"
              style={{ fontSize: "0.875rem", color: "#111827" }}
            >
              Remember me
            </label>
          </div>

          <div>
            <a
              href="#"
              style={{
                fontSize: "0.875rem",
                fontWeight: "500",
                color: "#667eea",
                textDecoration: "none",
              }}
              onMouseOver={(e) => (e.target.style.color = "#5a67d8")}
              onMouseOut={(e) => (e.target.style.color = "#667eea")}
            >
              Forgot your password?
            </a>
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {isLoading ? (
              <div style={{ display: "flex", alignItems: "center" }}>
                <svg
                  className="loading-spinner animate-spin"
                  style={{
                    width: "1rem",
                    height: "1rem",
                    marginRight: "0.75rem",
                  }}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    style={{ opacity: 0.25 }}
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    style={{ opacity: 0.75 }}
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Signing in...
              </div>
            ) : (
              "Sign in"
            )}
          </button>
        </div>

        <div style={{ marginTop: "1.5rem" }}>
          <div style={{ position: "relative", textAlign: "center" }}>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "0",
                right: "0",
                height: "1px",
                background: "#d1d5db",
              }}
            ></div>
            <div
              style={{
                position: "relative",
                display: "inline-block",
                background: "white",
                padding: "0 1rem",
                fontSize: "0.875rem",
                color: "#6b7280",
              }}
            >
              Or continue with
            </div>
          </div>

          <div
            style={{
              marginTop: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {/* Google Sign-In Button */}
            <button
              type="button"
              className="btn-secondary"
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#ffffff",
                border: "1px solid #d1d5db",
                color: "#374151",
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "1rem",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              id="google-signin-button"
            >
              {isGoogleLoading ? (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <svg
                    className="loading-spinner animate-spin"
                    style={{
                      width: "1.25rem",
                      height: "1.25rem",
                      marginRight: "0.5rem",
                    }}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      style={{ opacity: 0.25 }}
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      style={{ opacity: 0.75 }}
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing in...
                </div>
              ) : (
                <>
                  {/* Google Icon SVG */}
                  <svg
                    style={{
                      width: "1.25rem",
                      height: "1.25rem",
                      marginRight: "0.5rem",
                    }}
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Sign in with Google
                </>
              )}
            </button>

            {/* SingPass Button */}
            <button
              type="button"
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#dc2626",
                border: "1px solid #dc2626",
                color: "white",
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "1rem",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onClick={() => onLogin("singpass-user@cea.gov.sg")}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#b91c1c")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#dc2626")}
            >
              <svg
                style={{
                  width: "1.25rem",
                  height: "1.25rem",
                  marginRight: "0.5rem",
                }}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.331-.48-.619-.898-.834-.421-.215-.89-.322-1.409-.322-.965 0-1.722.308-2.271.924-.549.616-.824 1.436-.824 2.46v.096c0 .965.275 1.776.824 2.433.549.657 1.306.986 2.271.986.519 0 .988-.107 1.409-.322.418-.215.729-.503.898-.834V14.4h1.627V9.6h-1.627v1.56z" />
              </svg>
              Sign in with SingPass
            </button>
          </div>
        </div>
      </form>

      <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>
          By signing in, you agree to our{" "}
          <a href="#" style={{ color: "#667eea", textDecoration: "none" }}>
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" style={{ color: "#667eea", textDecoration: "none" }}>
            Privacy Policy
          </a>
        </p>
      </div>
    </LayoutWrapper>
  );
};

export default Login;
