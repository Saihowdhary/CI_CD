FROM node:22-alpine AS build

WORKDIR /app

COPY CI_CD_FRONTEND/package*.json ./
RUN npm ci

COPY CI_CD_FRONTEND/ ./
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
