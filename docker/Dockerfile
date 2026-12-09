FROM registry.access.redhat.com/ubi9/nginx-122:latest

USER root

# Create nginx.default.d directory and copy configuration
RUN mkdir -p /opt/app-root/etc/nginx.default.d
COPY nginx.conf /opt/app-root/etc/nginx.default.d/default.conf

# Copy the built static files to the default nginx document root
COPY dist/public /opt/app-root/src

# Fix permissions for OpenShift
RUN chown -R 1001:0 /opt/app-root/src && \
    chmod -R g=u /opt/app-root/src

EXPOSE 8080

USER 1001

WORKDIR /opt/app-root/src

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
