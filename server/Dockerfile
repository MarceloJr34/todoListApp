# Usar imagem oficial do Node
FROM node:20

# Definir diretório de trabalho dentro do container
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o restante do código
COPY . .

# Expor a porta usada pelo servidor
EXPOSE 5000

# Comando para iniciar o servidor
CMD ["node", "index.js"]