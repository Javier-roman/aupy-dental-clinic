FROM node:20-alpine
WORKDIR /app

# Copiar dependencias
COPY package*.json ./
RUN npm install --production

# Copiar backend + frontend
COPY . .

# Crear carpeta de uploads si no existe
RUN mkdir -p /app/uploads

EXPOSE 3000
CMD ["node", "index.js"]
