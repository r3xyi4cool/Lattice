// Import the configuration function provided by Vite
// Import the React plugin so Vite can understand and process React code
//Import the Tailwind CSS plugin to integrate Tailwind with Vite
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// Export the configuration object for Vite
export default defineConfig({
   // Register the plugins that Vite should use
  plugins: [
    //for React support
    react(),
    //  Tailwind CSS processing
    tailwindcss(),
  ],
})
