FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY sekaidevec.conf /etc/nginx/conf.d/default.conf

RUN mkdir -p /var/log/nginx
