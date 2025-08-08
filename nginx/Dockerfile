FROM nginx:1.25.4-alpine

# Copy the NGINX configuration
COPY nginx.conf.prod /etc/nginx/nginx.conf
COPY wait-for.sh /wait-for.sh
RUN chmod +x /wait-for.sh
# Expose port 80
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]