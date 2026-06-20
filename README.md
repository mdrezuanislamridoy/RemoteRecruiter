# RemoteRecruiter

RemoteRecruiter is a modern, responsive landing page for a global job board platform. It connects candidates with opportunities around the world, featuring a dynamic UI with smooth scroll animations, interactive components, and premium styling.

## Project Setup Instructions

Follow these steps to set up the project locally:

1. **Clone the repository:**
   \`\`\`bash
   git clone <repository-url>
   cd RemoteRecruiter
   \`\`\`

2. **Install dependencies:**
   Make sure you have Node.js installed. Run the following command in the project root:
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server:**
   Start the local development server using Vite:
   \`\`\`bash
   npm run dev
   \`\`\`
   Open the provided local URL (usually `http://localhost:5173`) in your browser to view the application.

4. **Build for production:**
   To create a production-ready build:
   \`\`\`bash
   npm run build
   \`\`\`
   The optimized output will be in the `dist` directory.

## Frameworks and Libraries Used

- **React (v19):** Modern JavaScript library for building user interfaces.
- **TypeScript:** Adds static typing to JavaScript for better developer experience and code quality.
- **Vite:** Next-generation frontend tooling for fast development and optimized builds.
- **Tailwind CSS (v4):** Utility-first CSS framework for rapid and responsive UI styling.
- **Native Intersection Observer API:** Used via a custom `useScrollReveal` hook for lightweight, dependency-free scroll animations.

## Features

- **Design Fidelity:** Accurately matches modern UI/UX principles with smooth hover states and scalable transitions.
- **Scroll Animations:** Sections elegantly fade in and slide up as you scroll down the page.
- **Interactive Elements:** An accordion-style "Common Questions" section and a floating "Scroll to Top" button that appears when scrolling past the hero section.
- **Performance Optimized:** Uses native lazy loading (`loading="lazy"`) for all images, ensuring quick initial load times and high Lighthouse scores.

## Known Issues or Limitations

- **Mock Data:** The "Common Questions" (FAQ) section currently uses placeholder text. This should be replaced with actual production content.
- **Placeholder Assets:** Some images (like `/Group 136.png`, `/Group 13.png`) are placeholder assets from the design file. They should be verified and potentially compressed further for optimal production performance.
- **Form Submissions:** The "Get Started" and other call-to-action buttons are currently visual only and do not wire up to a backend API or authentication flow.
- **Vite React Compiler:** The new React compiler is enabled via Babel in Vite, which is experimental but improves performance out-of-the-box.
