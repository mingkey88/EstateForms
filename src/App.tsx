import React, { useState, useContext, createContext, useRef } from "react";

// Type definitions
interface IconProps {
  className?: string;
  size?: number | string;
}

interface LayoutWrapperProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

interface LoginProps {
  onLogin: (email: string) => void;
}

interface FormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

interface ClientData {
  name: string;
  nric: string;
  address: string;
  contact: string;
  email?: string;
}

interface TransactionDetails {
  propertyType: string;
  transactionType: string;
  subType: string;
}

interface GeneratedForm {
  id: string | number;
  name: string;
  data: any;
  status: string;
}

interface ClientDataCollectionProps {
  onDataCollected: (data: ClientData) => void;
}

interface PropertyTransactionDetailsProps {
  onDetailsSet: (details: TransactionDetails) => void;
}

interface DynamicFormGenerationProps {
  clientData: ClientData | null;
  transactionDetails: TransactionDetails | null;
  onFormsGenerated: (forms: GeneratedForm[]) => void;
}

interface DocumentWorkflowProps {
  generatedForms: GeneratedForm[];
  clientData: ClientData | null;
}

interface DataRetentionPolicyProps {
  clientData: ClientData | null;
  generatedForms: GeneratedForm[];
}

// Custom SVG Icons to replace lucide-react
const Camera: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const Upload: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
    />
  </svg>
);

const Edit3: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const FileText: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const Send: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
    />
  </svg>
);

const Download: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const Eye: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
);

const Check: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const Clock: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const AlertTriangle: React.FC<IconProps> = ({ className = "w-6 h-6", size }) => (
  <svg
    className={className}
    style={size ? { width: size, height: size } : {}}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z"
    />
  </svg>
);

// LayoutWrapper Component (replacing the missing import)
const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-6 h-6 text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-gray-600">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
};

// Login Component (integrated from Login.tsx)
const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    const newErrors: FormErrors = {};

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

  const handleSubmit = () => {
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

  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    // Simulate Google sign-in for demo
    setTimeout(() => {
      setIsGoogleLoading(false);
      onLogin("google-user@gmail.com");
    }, 1500);
  };

  return (
    <LayoutWrapper
      title="CEA Compliance Portal"
      subtitle="Sign in to access your professional dashboard"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email address
          </label>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleInputChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="w-4 h-4 mr-2 rounded" />
            <span className="text-sm text-gray-700">Remember me</span>
          </label>
          <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
            Forgot password?
          </a>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">
              Or continue with
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {/* Google Sign-In Button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading}
            className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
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
            {isGoogleLoading ? "Signing in..." : "Sign in with Google"}
          </button>

          {/* SingPass Button */}
          <button
            onClick={() => onLogin("singpass-user@cea.gov.sg")}
            className="w-full flex justify-center items-center px-4 py-2 border border-red-600 rounded-lg shadow-sm bg-red-600 text-sm font-medium text-white hover:bg-red-700"
          >
            <svg
              className="w-5 h-5 mr-2"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.331-.48-.619-.898-.834-.421-.215-.89-.322-1.409-.322-.965 0-1.722.308-2.271.924-.549.616-.824 1.436-.824 2.46v.096c0 .965.275 1.776.824 2.433.549.657 1.306.986 2.271.986.519 0 .988-.107 1.409-.322.418-.215.729-.503.898-.834V14.4h1.627V9.6h-1.627v1.56z" />
            </svg>
            Sign in with SingPass
          </button>
        </div>

        <p className="text-center text-xs text-gray-500">
          By signing in, you agree to our{" "}
          <a href="#" className="text-blue-600 hover:text-blue-700">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 hover:text-blue-700">
            Privacy Policy
          </a>
        </p>
      </div>
    </LayoutWrapper>
  );
};

// Main App Component
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  // Context for global state management
  const AppContext = createContext<any>(null);

  // Simulated API functions
  const simulateOcr = (imageFile: File) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: "John Doe",
          nric: "S1234567A",
          address: "123 Orchard Road, Singapore 238858",
          contact: "+65 9123 4567",
        });
      }, 2000);
    });
  };

  const simulateEmailSend = (email: string, content: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, messageId: Date.now().toString() });
      }, 1000);
    });
  };

  const simulateESignature = (documentId: string | number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ signatureId: Date.now().toString(), signed: true });
      }, 1500);
    });
  };

  // Form templates and logic
  const getDefaultForms = (propertyType: string, transactionType: string, subType: string) => {
    const forms: { [key: string]: string[] } = {
      "HDB-Lease": [
        "Tenancy Agreement",
        "CEA/Commission Form",
        "Annex A",
        "Inventory List",
        "Stamp Certificate",
        "NRIC/Pass",
      ],
      "Private-Residential-Lease": [
        "Tenancy Agreement",
        "CEA/Commission Form",
        "Annex A",
        "Inventory List",
        "Stamp Certificate",
        "NRIC/Pass",
        "CDD Screening",
      ],
      "Commercial-Lease": [
        "Tenancy Agreement",
        "CEA/Commission Form",
        "Annex A",
        "Inventory List",
        "Stamp Certificate",
        "NRIC/Pass",
        "CDD Screening",
        "AML Screening",
      ],
      "Industrial-Lease": [
        "Tenancy Agreement",
        "CEA/Commission Form",
        "Annex A",
        "Inventory List",
        "Stamp Certificate",
        "NRIC/Pass",
        "CDD Screening",
        "AML Screening",
      ],
      "HDB-Sale": [
        "OTP",
        "CEA/Commission Form",
        "NRIC/Pass",
        "Designated Customer Particulars Form",
        "CDD & AML Screening",
      ],
      "Private-Residential-Sale": [
        "OTP/Sales Form",
        "CEA/Commission Form",
        "NRIC/Passport",
        "Designated Customer Particulars Form",
        "CDD Screening",
      ],
      "Commercial-Sale": [
        "OTP/Sales Form",
        "CEA/Commission Form",
        "NRIC/Passport",
        "Designated Customer Particulars Form",
        "CDD Screening",
        "ECDD measures",
      ],
      "Industrial-Sale": [
        "OTP/Sales Form",
        "CEA/Commission Form",
        "NRIC/Passport",
        "Designated Customer Particulars Form",
        "CDD Screening",
        "ECDD measures",
      ],
    };

    const key = `${propertyType}-${transactionType}`;
    return forms[key] || [];
  };

  // Client Data Collection Component
  const ClientDataCollection: React.FC<ClientDataCollectionProps> = ({ onDataCollected }) => {
    const [activeMethod, setActiveMethod] = useState("manual");
    const [clientData, setClientData] = useState<ClientData>({
      name: "",
      nric: "",
      address: "",
      contact: "",
      email: "",
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [ocrResult, setOcrResult] = useState<ClientData | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleOcrCapture = async (file: File | null) => {
      if (!file) return;

      setIsProcessing(true);
      try {
        const result = await simulateOcr(file);
        setOcrResult(result);
        setClientData((prev) => ({ ...prev, ...result }));
      } catch (error) {
        console.error("OCR failed:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    const handleManualSubmit = () => {
      if (clientData.name && clientData.nric) {
        onDataCollected(clientData);
      }
    };

    const sendClientLink = async () => {
      if (!clientData.email) return;

      setIsProcessing(true);
      try {
        await simulateEmailSend(clientData.email, "Client data entry link");
        alert("Secure link sent to client successfully!");
      } catch (error) {
        console.error("Email failed:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Edit3 className="mr-2" size={20} />
          Client Data Collection
        </h2>

        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveMethod("manual")}
            className={`px-4 py-2 rounded-md ${
              activeMethod === "manual"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Manual Entry
          </button>
          <button
            onClick={() => setActiveMethod("ocr")}
            className={`px-4 py-2 rounded-md ${
              activeMethod === "ocr" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            OCR Capture
          </button>
          <button
            onClick={() => setActiveMethod("client")}
            className={`px-4 py-2 rounded-md ${
              activeMethod === "client"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Client Self-Entry
          </button>
        </div>

        {activeMethod === "ocr" && (
          <div className="mb-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Camera size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">
                Upload ID document for OCR processing
              </p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleOcrCapture(e.target.files[0])}
                accept="image/*,.pdf"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
              >
                {isProcessing ? "Processing..." : "Choose File"}
              </button>
            </div>

            {ocrResult && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
                <p className="text-green-800 font-medium">
                  OCR Results (Please verify and edit if needed):
                </p>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={clientData.name}
              onChange={(e) =>
                setClientData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NRIC/Passport
            </label>
            <input
              type="text"
              value={clientData.nric}
              onChange={(e) =>
                setClientData((prev) => ({ ...prev, nric: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter NRIC/Passport number"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <input
              type="text"
              value={clientData.address}
              onChange={(e) =>
                setClientData((prev) => ({ ...prev, address: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter full address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number
            </label>
            <input
              type="tel"
              value={clientData.contact}
              onChange={(e) =>
                setClientData((prev) => ({ ...prev, contact: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+65 XXXX XXXX"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={clientData.email}
              onChange={(e) =>
                setClientData((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="client@example.com"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={handleManualSubmit}
            disabled={!clientData.name || !clientData.nric}
            className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Client Data
          </button>

          {activeMethod === "client" && (
            <button
              onClick={sendClientLink}
              disabled={!clientData.email || isProcessing}
              className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
            >
              {isProcessing ? "Sending..." : "Send Client Link"}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Property & Transaction Details Component
  const PropertyTransactionDetails: React.FC<PropertyTransactionDetailsProps> = ({ onDetailsSet }) => {
    const [propertyType, setPropertyType] = useState("");
    const [transactionType, setTransactionType] = useState("");
    const [subType, setSubType] = useState("");
    const [otherProperty, setOtherProperty] = useState("");
    const [otherSubType, setOtherSubType] = useState("");

    const handleSubmit = () => {
      if (propertyType && transactionType) {
        const details = {
          propertyType:
            propertyType === "Others" ? otherProperty : propertyType,
          transactionType,
          subType: subType === "Others" ? otherSubType : subType,
        };
        onDetailsSet(details);
      }
    };

    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FileText className="mr-2" size={20} />
          Property & Transaction Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Type
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Property Type</option>
              <option value="HDB">HDB</option>
              <option value="Private-Residential">Private Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
              <option value="Others">Others</option>
            </select>

            {propertyType === "Others" && (
              <input
                type="text"
                value={otherProperty}
                onChange={(e) => setOtherProperty(e.target.value)}
                placeholder="Specify property type"
                className="w-full mt-2 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transaction Type
            </label>
            <select
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Transaction Type</option>
              <option value="Sale">Sale</option>
              <option value="Lease">Lease</option>
            </select>
          </div>

          {transactionType && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {transactionType} Type
              </label>
              <select
                value={subType}
                onChange={(e) => setSubType(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select {transactionType} Type</option>
                {transactionType === "Sale" ? (
                  <>
                    <option value="Seller">Seller</option>
                    <option value="Buyer">Buyer</option>
                    <option value="Others">Others</option>
                  </>
                ) : (
                  <>
                    <option value="Landlord">Landlord</option>
                    <option value="Tenant">Tenant</option>
                    <option value="Others">Others</option>
                  </>
                )}
              </select>

              {subType === "Others" && (
                <input
                  type="text"
                  value={otherSubType}
                  onChange={(e) => setOtherSubType(e.target.value)}
                  placeholder={`Specify ${transactionType.toLowerCase()} type`}
                  className="w-full mt-2 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!propertyType || !transactionType || !subType}
          className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Set Transaction Details
        </button>
      </div>
    );
  };

  // Dynamic Form Generation Component
  const DynamicFormGeneration: React.FC<DynamicFormGenerationProps> = ({
    clientData,
    transactionDetails,
    onFormsGenerated,
  }) => {
    const [selectedForms, setSelectedForms] = useState<string[]>([]);
    const [customForms, setCustomForms] = useState<any[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const customFileRef = useRef<HTMLInputElement>(null);

    const availableForms = [
      "Tenancy Agreement",
      "Option to Purchase",
      "CEA/Commission Form",
      "Annex A",
      "Inventory List",
      "Stamp Certificate",
      "NRIC/Pass",
      "CDD Screening",
      "AML Screening",
      "Designated Customer Particulars Form",
      "ECDD measures",
      "OTP",
      "OTP/Sales Form",
    ];

    React.useEffect(() => {
      if (transactionDetails) {
        const defaultForms = getDefaultForms(
          transactionDetails.propertyType,
          transactionDetails.transactionType,
          transactionDetails.subType
        );
        setSelectedForms(defaultForms);
      }
    }, [transactionDetails]);

    const toggleForm = (form: string) => {
      setSelectedForms((prev) =>
        prev.includes(form) ? prev.filter((f) => f !== form) : [...prev, form]
      );
    };

    const handleCustomFormUpload = (file: File | null) => {
      if (file) {
        setCustomForms((prev) => [
          ...prev,
          {
            name: file.name,
            file: file,
            id: Date.now().toString(),
          },
        ]);
      }
    };

    const generateForms = async () => {
      setIsGenerating(true);

      const generatedForms = selectedForms.map((formName) => ({
        id: Date.now() + Math.random(),
        name: formName,
        data: {
          ...clientData,
          ...transactionDetails,
          generatedAt: new Date().toISOString(),
        },
        status: "generated",
      }));

      const customFormData = customForms.map((form) => ({
        id: form.id,
        name: form.name,
        data: {
          ...clientData,
          ...transactionDetails,
          customFile: form.file.name,
        },
        status: "uploaded",
      }));

      setTimeout(() => {
        setIsGenerating(false);
        onFormsGenerated([...generatedForms, ...customFormData]);
      }, 2000);
    };

    if (!transactionDetails) {
      return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Dynamic Form Generation
          </h2>
          <p className="text-gray-600">Please set transaction details first.</p>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FileText className="mr-2" size={20} />
          Dynamic Form Generation
        </h2>

        <div className="mb-4 p-4 bg-blue-50 rounded-md">
          <h3 className="font-medium text-blue-900 mb-2">
            Transaction Summary
          </h3>
          <p className="text-sm text-blue-800">
            {transactionDetails.propertyType} -{" "}
            {transactionDetails.transactionType} ({transactionDetails.subType})
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">
            Required Forms (Auto-selected based on transaction type):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {availableForms.map((form) => (
              <label key={form} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedForms.includes(form)}
                  onChange={() => toggleForm(form)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">{form}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-medium mb-3">Custom Forms:</h3>
          <input
            type="file"
            ref={customFileRef}
            onChange={(e) => handleCustomFormUpload(e.target.files[0])}
            accept=".pdf"
            className="hidden"
          />
          <button
            onClick={() => customFileRef.current?.click()}
            className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 flex items-center"
          >
            <Upload className="mr-2" size={16} />
            Upload Custom PDF Form
          </button>

          {customForms.length > 0 && (
            <div className="mt-3">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Uploaded Custom Forms:
              </p>
              {customForms.map((form) => (
                <div
                  key={form.id}
                  className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-md mb-1"
                >
                  {form.name}
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={generateForms}
          disabled={selectedForms.length === 0 || isGenerating}
          className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? "Generating Forms..." : "Generate Forms"}
        </button>
      </div>
    );
  };

  // Document Workflow Component
  const DocumentWorkflow: React.FC<DocumentWorkflowProps> = ({ generatedForms, clientData }) => {
    const [workflowStatus, setWorkflowStatus] = useState<{ [key: string]: string }>({});
    const [isProcessing, setIsProcessing] = useState(false);

    const updateFormStatus = (formId: string | number, status: string) => {
      setWorkflowStatus((prev) => ({
        ...prev,
        [formId]: status,
      }));
    };

    const sendForReview = async (formId: string | number) => {
      if (!clientData.email) {
        alert("Client email required for review link");
        return;
      }

      setIsProcessing(true);
      try {
        await simulateEmailSend(clientData.email, "Form review link");
        updateFormStatus(formId, "sent-for-review");
        alert("Review link sent to client successfully!");
      } catch (error) {
        console.error("Failed to send review link:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    const processSignature = async (formId: string | number) => {
      setIsProcessing(true);
      try {
        await simulateESignature(formId);
        updateFormStatus(formId, "signed");

        await simulateEmailSend(clientData.email, "Signed document");
        await simulateEmailSend(
          "company@example.com",
          "Signed document - central records"
        );
        await simulateEmailSend(
          "agent@example.com",
          "Signed document - agent copy"
        );

        updateFormStatus(formId, "distributed");
        alert("Document signed and distributed successfully!");
      } catch (error) {
        console.error("Signature process failed:", error);
      } finally {
        setIsProcessing(false);
      }
    };

    const downloadPdf = (formId: string | number) => {
      const form = generatedForms.find((f) => f.id === formId);
      const dataStr = JSON.stringify(form.data, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${form.name.replace(/\s+/g, "_")}_${formId}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    };

    const getStatusColor = (status: string) => {
      switch (status) {
        case "sent-for-review":
          return "text-blue-600 bg-blue-50";
        case "signed":
          return "text-green-600 bg-green-50";
        case "distributed":
          return "text-purple-600 bg-purple-50";
        default:
          return "text-gray-600 bg-gray-50";
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case "sent-for-review":
          return <Clock size={16} />;
        case "signed":
          return <Check size={16} />;
        case "distributed":
          return <Send size={16} />;
        default:
          return <FileText size={16} />;
      }
    };

    if (!generatedForms || generatedForms.length === 0) {
      return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Document Workflow</h2>
          <p className="text-gray-600">No forms generated yet.</p>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FileText className="mr-2" size={20} />
          Document Workflow & Lifecycle
        </h2>

        <div className="space-y-4">
          {generatedForms.map((form) => {
            const status = workflowStatus[form.id] || "generated";

            return (
              <div
                key={form.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium text-lg">{form.name}</h3>
                    <div
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        status
                      )}`}
                    >
                      {getStatusIcon(status)}
                      <span className="ml-1 capitalize">
                        {status.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-3 text-sm text-gray-600">
                  <p>
                    <strong>Client:</strong> {form.data.name} ({form.data.nric})
                  </p>
                  <p>
                    <strong>Generated:</strong>{" "}
                    {new Date(form.data.generatedAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => sendForReview(form.id)}
                    disabled={isProcessing || status === "distributed"}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50 flex items-center"
                  >
                    <Send className="mr-1" size={14} />
                    Send for Review
                  </button>

                  <button
                    onClick={() => processSignature(form.id)}
                    disabled={isProcessing || status === "distributed"}
                    className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 disabled:opacity-50 flex items-center"
                  >
                    <Edit3 className="mr-1" size={14} />
                    E-Signature
                  </button>

                  <button
                    onClick={() => downloadPdf(form.id)}
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 flex items-center"
                  >
                    <Download className="mr-1" size={14} />
                    Download PDF
                  </button>

                  <button
                    onClick={() =>
                      alert(
                        `Previewing ${
                          form.name
                        } with populated data:\n${JSON.stringify(
                          form.data,
                          null,
                          2
                        )}`
                      )
                    }
                    className="bg-purple-500 text-white px-3 py-1 rounded text-sm hover:bg-purple-600 flex items-center"
                  >
                    <Eye className="mr-1" size={14} />
                    Preview
                  </button>
                </div>

                {status === "distributed" && (
                  <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-800">
                    <p className="flex items-center">
                      <Check className="mr-1" size={14} />
                      Document distributed to: Client, Company Records, Agent
                      Dashboard
                    </p>
                    <p className="text-xs mt-1 text-green-600">
                      ⚠️ Scheduled for auto-deletion after 5 years (Singapore
                      compliance)
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Data Retention Policy Component
  const DataRetentionPolicy: React.FC<DataRetentionPolicyProps> = ({ clientData, generatedForms }) => {
    const [retentionStatus, setRetentionStatus] = useState<any[]>([]);

    React.useEffect(() => {
      if (generatedForms && generatedForms.length > 0) {
        const mockRetentionData = generatedForms.map((form) => ({
          id: form.id,
          name: form.name,
          createdDate: new Date(form.data.generatedAt),
          expiryDate: new Date(
            new Date(form.data.generatedAt).getTime() +
              5 * 365 * 24 * 60 * 60 * 1000
          ),
          status: "active",
        }));
        setRetentionStatus(mockRetentionData);
      }
    }, [generatedForms]);

    const getDaysUntilExpiry = (expiryDate: Date) => {
      const now = new Date();
      const diffTime = expiryDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    };

    const getRetentionStatusColor = (daysUntilExpiry: number) => {
      if (daysUntilExpiry < 0) return "text-red-600 bg-red-50";
      if (daysUntilExpiry < 365) return "text-yellow-600 bg-yellow-50";
      return "text-green-600 bg-green-50";
    };

    if (!generatedForms || generatedForms.length === 0) {
      return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <AlertTriangle className="mr-2" size={20} />
            Data Retention Policy
          </h2>
          <p className="text-gray-600">
            No documents to track for retention policy.
          </p>
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h3 className="font-medium text-blue-900 mb-2">
              Singapore Compliance
            </h3>
            <p className="text-sm text-blue-800">
              All client data and documents are automatically scheduled for
              deletion after 5 years in compliance with Singapore data
              protection regulations.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <AlertTriangle className="mr-2" size={20} />
          Data Retention Policy
        </h2>

        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h3 className="font-medium text-blue-900 mb-2">
            Singapore Compliance
          </h3>
          <p className="text-sm text-blue-800">
            Documents are automatically scheduled for deletion 5 years after
            creation to comply with Singapore data protection regulations.
          </p>
        </div>

        <div className="space-y-3">
          {retentionStatus.map((item) => {
            const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
            const statusColor = getRetentionStatusColor(daysUntilExpiry);

            return (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      Created: {item.createdDate.toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      Expires: {item.expiryDate.toLocaleDateString()}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}
                  >
                    {daysUntilExpiry < 0
                      ? "EXPIRED - Pending Deletion"
                      : daysUntilExpiry < 365
                      ? `${daysUntilExpiry} days until deletion`
                      : `${Math.floor(daysUntilExpiry / 365)} years remaining`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Main Application Component
  const PropertyAgentApp = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [clientData, setClientData] = useState<ClientData | null>(null);
    const [transactionDetails, setTransactionDetails] = useState<TransactionDetails | null>(null);
    const [generatedForms, setGeneratedForms] = useState<GeneratedForm[]>([]);

    const handleClientDataCollected = (data: ClientData) => {
      setClientData(data);
      setCurrentStep(2);
    };

    const handleTransactionDetailsSet = (details: TransactionDetails) => {
      setTransactionDetails(details);
      setCurrentStep(3);
    };

    const handleFormsGenerated = (forms: GeneratedForm[]) => {
      setGeneratedForms(forms);
      setCurrentStep(4);
    };

    const resetApplication = () => {
      setCurrentStep(1);
      setClientData(null);
      setTransactionDetails(null);
      setGeneratedForms([]);
    };

    return (
      <AppContext.Provider
        value={{ clientData, transactionDetails, generatedForms }}
      >
        <div className="min-h-screen bg-gray-50">
          <div className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Property Agent Compliance & Workflow System
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Singapore Property Agent Document Management Platform -
                    Welcome, {userEmail}
                  </p>
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={resetApplication}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 text-sm"
                  >
                    Reset Application
                  </button>
                  <button
                    onClick={handleLogout}
                    className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 text-sm"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {[
                  { step: 1, label: "Client Data", completed: currentStep > 1 },
                  {
                    step: 2,
                    label: "Transaction Details",
                    completed: currentStep > 2,
                  },
                  {
                    step: 3,
                    label: "Form Generation",
                    completed: currentStep > 3,
                  },
                  { step: 4, label: "Document Workflow", completed: false },
                ].map((item, index) => (
                  <div key={item.step} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                        currentStep >= item.step
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "border-gray-300 text-gray-400"
                      }`}
                    >
                      {item.completed ? <Check size={16} /> : item.step}
                    </div>
                    <span
                      className={`ml-2 text-sm font-medium ${
                        currentStep >= item.step
                          ? "text-blue-600"
                          : "text-gray-400"
                      }`}
                    >
                      {item.label}
                    </span>
                    {index < 3 && (
                      <div
                        className={`mx-4 h-0.5 w-16 ${
                          currentStep > item.step
                            ? "bg-blue-500"
                            : "bg-gray-300"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {currentStep >= 1 && (
              <ClientDataCollection
                onDataCollected={handleClientDataCollected}
              />
            )}

            {currentStep >= 2 && (
              <PropertyTransactionDetails
                onDetailsSet={handleTransactionDetailsSet}
              />
            )}

            {currentStep >= 3 && (
              <DynamicFormGeneration
                clientData={clientData}
                transactionDetails={transactionDetails}
                onFormsGenerated={handleFormsGenerated}
              />
            )}

            {currentStep >= 4 && (
              <>
                <DocumentWorkflow
                  generatedForms={generatedForms}
                  clientData={clientData}
                />
                <DataRetentionPolicy
                  clientData={clientData}
                  generatedForms={generatedForms}
                />
              </>
            )}
          </div>
        </div>
      </AppContext.Provider>
    );
  };

  return (
    <div>
      {isLoggedIn ? (
        <PropertyAgentApp userEmail={userEmail} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
