FROM nginx:alpine

WORKDIR /usr/share/nginx/html

COPY index.html style.css hero-ring.js script.js ./
COPY images/ ./images/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
