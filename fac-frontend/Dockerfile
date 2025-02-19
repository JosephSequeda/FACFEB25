FROM node:18.16.0

# Create app directory
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json /usr/src/app/
RUN npm install
RUN npm install -g @angular/cli@16.2.0

# Bundle app source
COPY . /usr/src/app

# Expose $PORT on container.
# We use a varibale here as the port is something that can differ on the environment.
EXPOSE $PORT


CMD ng serve --host 0.0.0.0