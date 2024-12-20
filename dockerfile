FROM node:20-alpine AS builder

WORKDIR /project

COPY package.json .
COPY package-lock.json .

RUN npm install

COPY . .

ARG ENVIRONMENT=staging

RUN npm run build:${ENVIRONMENT}


# STEP 2 build a small nginx image with static website
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

COPY nginx/default.conf /etc/nginx/conf.d/

# From 'builder' copy website to default nginx public folder
COPY --from=builder /project/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
