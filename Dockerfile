FROM node:22-alpine

# Dossier de travail
WORKDIR /app

# Copier les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code
COPY . .

# Builder NestJS
RUN npm run build

# Exposer le port
EXPOSE 3000

# Lancer l’application
CMD ["node", "dist/main.js"]
