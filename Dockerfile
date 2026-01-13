# Dockerfile para compatibilidade com Render
# Este projeto usa Node.js nativo, não requer Docker
# Mas este arquivo permite que o Render faça o build corretamente

FROM node:20-alpine

WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala dependências
RUN npm ci

# Copia o código fonte
COPY . .

# Build da aplicação
RUN npm run build

# Expõe a porta (Render usa a variável PORT automaticamente)
EXPOSE 10000

# Comando de start
CMD ["npm", "start"]
