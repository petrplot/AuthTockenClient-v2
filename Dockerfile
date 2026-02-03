# Этап 1: Сборка
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Этап 2: Запуск на отдельном сервере (Nginx)
FROM nginx:stable-alpine
# Копируем конфиг
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Копируем билд из первого этапа
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
