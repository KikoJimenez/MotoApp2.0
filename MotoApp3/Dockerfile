FROM node:20

WORKDIR /app

RUN npm install -g expo-cli

EXPOSE 8081
EXPOSE 19000
EXPOSE 19001
EXPOSE 19002

CMD ["npx", "expo", "start", "--tunnel"]
