# CLAUDE.md - Development Guide

This file contains essential information for Claude Code to understand and work effectively with the EstateForms project.

## Project Overview

**EstateForms** is a comprehensive **Property Agent Productivity & Compliance System** designed to solve the core pain point of document creation for Singapore property agents. The system transforms manual, repetitive data entry into a streamlined "one-and-done" digital process, dramatically reducing administrative overhead and human error in property transactions.

### Product Vision
KeyFlow's vision is to become the central command center for property agents, automating the entire deal-closing workflow. This MVP focuses on the most crucial first step: solving document creation by eliminating repetitive manual data entry.

### Target User Persona
**"Digital Adapter" Alex Tan** - A 30-45 year old Singaporean property agent who:
- Goals: Close deals faster, reduce admin work, appear professional to clients, maintain compliance
- Frustrations: Repetitive typing, contract typos, managing multiple file versions, clunky paper-to-digital processes

### Core Problem Statement
Property agents waste countless hours manually copying client, property, and financial details into multiple document templates. This process is slow, error-prone, and lacks centralized record-keeping, potentially jeopardizing deals and compliance.

### Business Goals & Success Metrics

#### Product Goal
Enable agents to generate complete, accurate, professionally formatted PDF contracts in under 5 minutes from a single web form.

#### Business Goal
Successfully launch MVP with at least 10 beta-tester agents to validate core business idea and gather V2 feedback.

#### Success Metrics (First 3 Months)
- **Activation**: ≥10 agents sign up and create their first document
- **Core Task Completion**: >80% of users who start a form successfully generate a PDF
- **Time-to-Value**: 75% reduction in contract creation time vs. manual methods
- **Qualitative Feedback**: Positive testimonials confirming time savings and stress reduction

### Current Pain Points (Alex's Typical Workflow)
1. **Meet Client** → **Info Gathering** via WhatsApp for documents
2. **AML/CDD Screening** → Manual portal entry, screenshot saving to random folders
3. **Form Filling Nightmare** → Copy-paste between Word templates, prone to typos
4. **Submission & Signatures** → PDF conversion, DocuSign uploads, multi-party coordination
5. **Agency Compliance** → Manual file gathering and portal uploads for compliance review

## Key Technologies & Dependencies

### Current Implementation (MVP)
- **React 19.1.1** with TypeScript 4.4.4
- **TailwindCSS 4.1.12** for styling (loaded via CDN)
- **React Scripts 5.0.1** for build tooling
- **EmailJS** for email functionality
- **PDF-lib** and **React-PDF** for PDF handling
- **Custom SVG icons** (no external icon library)

### Recommended Production Stack (From Tech Stack Analysis)
- **Frontend**: Next.js with React for production-grade structure and API routes
- **UI/Styling**: TailwindCSS + Headless UI Library (Radix UI or Headless UI)
- **Backend**: Next.js API Routes for MVP, Express.js for complex needs
- **Database**: PostgreSQL with Prisma ORM for type-safe database operations
- **PDF Generation**: pdf-lib for template-based PDF creation
- **Data Validation**: Zod for TypeScript-first schema validation
- **Deployment**: Vercel (frontend) + managed PostgreSQL (Supabase/Railway/AWS RDS)

## Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# TypeScript compilation check
npx tsc --noEmit
```

## Architecture Notes

### Component Structure
- **App.tsx**: Main application component (1532 lines) containing all business logic
- **Login.jsx**: Authentication component with multiple sign-in methods
- **LayoutWrapper.jsx**: Reusable layout component
- All components are functional components using React hooks

### Key Features Implementation

#### MVP Features (F1-F5 from PRD)
1. **User Authentication**: Email/password signup, login/logout, forgot password flow
2. **Client & Property Management**: Simple CRM for landlords, tenants, and properties
3. **Digital Form Builder**: Contract creation with auto-fill from CRM data
4. **PDF Generation Engine**: CEA-compliant document creation from form data
5. **Document History**: Centralized storage and retrieval of generated documents

#### Current Implementation Features
1. **Multi-step Workflow**: Uses state management to track current step (1-4)
2. **Client Data Collection**: Three methods (manual, OCR, client self-entry)
3. **Dynamic Form Generation**: Auto-selects forms based on property/transaction type
4. **Document Lifecycle**: Manages review, signature, and distribution workflow
5. **Compliance Tracking**: 5-year retention policy for Singapore regulations

#### Two Primary User Flows (From Solution Analysis)
1. **Flow 1 - "The Bridge" (Scan to Digitize)**:
   - For transitioning from paper-based habits
   - Upload scanned forms → OCR extraction → Digital processing
   - Uses AI services (Google Cloud Vision/AWS Textract) with human validation
   - Premium feature for V2

2. **Flow 2 - "The Highway" (Digital First)**:
   - Clean, pragmatic digital-native path
   - Direct web form input → PDF template population → Document generation
   - Core MVP foundation with maximum reliability

### State Management
- Uses React's built-in useState and useContext
- No external state management library (Redux, Zustand, etc.)
- Context provider wraps the main application for global state

### Styling Approach
- **TailwindCSS**: Primary styling framework
- **Inline styles**: Used extensively in Login.jsx for specific styling needs
- **CSS classes**: Custom classes defined in css.css and styles.css

## File Organization

```
├── src/
│   ├── App.tsx              # Main app logic (1532 lines)
│   ├── Login.jsx            # Authentication component
│   ├── index.tsx            # App entry point
│   ├── components/
│   │   └── LayoutWrapper.jsx # Layout component
│   ├── css.css              # Global styles
│   └── styles.css           # Additional styles
├── public/
│   ├── index.html           # HTML template
│   └── manifest.json        # PWA manifest
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript config
```

## Development Guidelines

### Code Style
- **TypeScript**: Strict mode enabled
- **JSX**: React JSX transform
- **ES Modules**: ESModuleInterop enabled
- **Components**: Use functional components with hooks
- **Props**: Type interfaces not explicitly defined (uses implicit typing)

### Common Patterns
1. **State Updates**: Uses functional updates with setState
2. **Event Handling**: Arrow functions for event handlers
3. **Conditional Rendering**: Ternary operators and logical AND
4. **API Simulation**: setTimeout functions to simulate async operations
5. **Form Validation**: Custom validation functions with error state

### Icon Implementation
The project uses **custom SVG components** instead of an icon library:
- Camera, Upload, Edit3, FileText, Send, Download, Eye, Check, Clock, AlertTriangle
- Each icon is a functional component accepting className and size props

### Mock API Functions
Several simulation functions are implemented:
- `simulateOcr()`: OCR processing simulation
- `simulateEmailSend()`: Email sending simulation
- `simulateESignature()`: E-signature processing simulation

## Testing & Quality Assurance

### Available Test Scripts
- `npm test`: Run Jest test runner
- Tests should be added in `__tests__` folders or `.test.tsx` files

### Linting & Formatting
- No explicit ESLint or Prettier configuration
- TypeScript compiler provides type checking
- Manual code review recommended

## Deployment Considerations

### Build Process
- `npm run build`: Creates optimized production build
- Static assets served from `public/` directory
- Build output goes to `build/` directory

### Environment Variables
- No environment variables currently configured
- EmailJS and Google Sign-in IDs are hardcoded (should be moved to env vars)

## MVP Scope & Roadmap

### In Scope for MVP (V1.0)
✅ **User Authentication** - Email/password with forgot password flow
✅ **Basic CRM** - Client profiles (Landlord/Tenant) and property management
✅ **Digital Form Builder** - Tenancy Agreement creation with validation
✅ **PDF Generation** - CEA-compliant template population
✅ **Document History** - Generated document storage and retrieval

### Out of Scope for MVP (Future Versions)
❌ **AI Form Scanning (Flow 1)** → V2 "wow" feature (too complex for MVP)
❌ **Integrated Digital Signatures** → V2 feature (DocuSign API integration)
❌ **AML/CDD Screening Integration** → V1.5 or V2 (separate workflow)
❌ **Payment Integration** → Future (IRAS stamp duty, etc.)
❌ **Complex Role Management** → Future (Admin/Team features)
❌ **Mobile App** → Web responsive only for MVP

### User Flow (MVP)
1. **Login** → Dashboard (recent clients list)
2. **Create New Contract** → Digital form presentation
3. **Client Selection** → Existing clients or create new ones
4. **Form Completion** → All required contract sections
5. **PDF Generation** → Download link provision
6. **Auto-save** → Document history storage

## Singapore Compliance Features

### Regulatory Requirements
- **CEA Compliance**: Singapore property agent licensing requirements
- **Data Protection**: PDPA compliance with 5-year retention
- **AML/CDD**: Anti-money laundering and customer due diligence
- **Document Standards**: Local property transaction forms

### Form Types by Property/Transaction
- **HDB Lease/Sale**: Specific form combinations
- **Private Residential**: Enhanced requirements
- **Commercial/Industrial**: Additional screening requirements

### Required Form Sections (Tenancy Agreement)
- **Party Details**: Landlord, Tenant, Occupiers with NRIC/FIN validation
- **Property Details**: Full address, property type, postal code
- **Tenancy Terms**: Start/end dates, rent amount, security deposit, payment schedule
- **Inventory List**: Simple text area for property contents
- **Clauses**: Pre-filled standard clauses with custom text options

## Common Development Tasks

### Adding New Forms
1. Add form name to `availableForms` array in DynamicFormGeneration
2. Update `getDefaultForms()` function with form mapping
3. Test form generation workflow

### Modifying Authentication
- Update Login.jsx for new authentication methods
- Modify `handleLogin()` in App.tsx for different user flows

### Styling Updates
- Primary: Modify TailwindCSS classes
- Custom: Update css.css or styles.css
- Component-specific: Use inline styles (Login.jsx pattern)

## Troubleshooting

### Common Issues
1. **TypeScript Errors**: Run `npx tsc --noEmit` to check types
2. **Missing Dependencies**: Run `npm install` after pulling changes
3. **Build Failures**: Check for unused imports or syntax errors
4. **Styling Issues**: Ensure TailwindCSS CDN is loading properly

### Debug Approaches
- Use React Developer Tools for component inspection
- Console.log for state debugging
- Network tab for simulated API calls
- TypeScript compiler for type issues