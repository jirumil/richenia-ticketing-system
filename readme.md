Richenia Tech — Core IT Helpdesk Engine

An architectural, highly secure, monochromatic IT Service Management (ITSM) and ticketing platform engineered for Richenia Tech. Built using the MERN stack (MongoDB, Express, React, Node.js) and styled natively with Tailwind CSS v4.

---

Technical Highlights

- Monochromatic Interface Design: A distraction-free user interface built using deep ink blacks, architectural grays, and paper-whites. Gradients and purple accents are omitted.
- Cinematic Theme Engine: Fully integrated, system-synced Light/Dark mode utility leveraging hardware-accelerated 300ms cross-fades to eliminate harsh user interface color snapping.
- Intent-Based Contrast Elements: Semantic accent colors are reserved for critical user interactions, utilizing solid ink red for destructive deletions and deep emerald green for issue resolutions.
- Secured Middleware Pipelines: Structured backend engine managing decoupled Cross-Origin Resource Sharing (CORS) headers, optimized preflight routing, and state-protected endpoint parameters.

---

Security Architecture and Vulnerability Mitigations

1. Client-Side Bypass Protection

- All role permissions for administrative management dashboards (such as /analytics and /admin/users) are protected via unified React ProtectedRoute wrappers.
- If unauthenticated states or standard clients attempt direct URL access, requests are intercepted and rerouted to the entry context alongside active error toast declarations.

2. Strategic Preflight Routing Order
   To address single-page application CORS handshake friction, the backend middleware stack executes in the following chronological sequence:

- CORS Mapping Engine: Handles global preflight OPTIONS verifications before down-stream processing blocks execute.
- Helmet Integration: Enforces structured Content Security Policies, overriding Cross-Origin Resource Policy (CORP) configurations to "cross-origin" where isolated data pools connect to separate domain architectures.
- Express Rate Limiter: Protects server integrity from distributed service exhaustion while whitelisting structural OPTIONS handshakes to prevent false authenticating dropouts.

---

Technology Stack

- Frontend Library: React 19 + React Router Dom v6
- Design Utility: Tailwind CSS v4
- Visual Assets: Lucide React Icon Pack
- Database Infrastructure: MongoDB Atlas Document Storage
- Runtime Framework: Node.js + Express REST API Engine
