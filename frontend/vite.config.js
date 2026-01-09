import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

<<<<<<< HEAD
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  server:{port:5173}
=======
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  }
>>>>>>> 62a9b00f7083e216acb789e8418dce4516cd29e3
})
