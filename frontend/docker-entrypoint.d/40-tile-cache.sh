#!/bin/sh
# Volume /var/cache/nginx verdeckt die Temp-Verzeichnisse des Images.
set -e
for dir in client_temp proxy_temp fastcgi_temp uwsgi_temp scgi_temp tiles; do
  mkdir -p "/var/cache/nginx/$dir"
done
chown -R nginx:nginx /var/cache/nginx
