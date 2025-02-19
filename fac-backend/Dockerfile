FROM node:14.18.3

# Create app directory
RUN mkdir -p /usr/src/app
# Instalar dependencias

WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json /usr/src/app/
RUN npm install
# RUN npm install dotenv

# Bundle app source
COPY . /usr/src/app

ENV PORT=$PORT


CMD [ "npm", "start" ]