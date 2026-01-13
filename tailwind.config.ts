import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // Captura todos os arquivos dentro da pasta src
    "./client/src/**/*.{ts,tsx,js,jsx}",
    
    // Inclui arquivos HTML na raiz do client
    "./client/index.html",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
