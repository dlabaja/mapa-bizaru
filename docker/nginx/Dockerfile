FROM nginx:latest

COPY scripts/ /docker-entrypoint.d/
RUN chmod +x /docker-entrypoint.d/*.sh

COPY default.conf /etc/nginx/conf.d/default.conf