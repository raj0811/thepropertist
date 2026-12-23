#!/bin/bash
# First-boot setup for the Oracle Cloud VM (Ubuntu). Runs once, as root.
set -euxo pipefail
export DEBIAN_FRONTEND=noninteractive

# Swap, so small VMs do not run out of memory
if [ ! -f /swapfile ]; then
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

apt-get update
apt-get install -y curl ca-certificates nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs

# Oracle's Ubuntu images block everything except SSH in iptables
iptables -C INPUT -p tcp --dport 80 -j ACCEPT 2>/dev/null || iptables -I INPUT 1 -p tcp --dport 80 -j ACCEPT
if command -v netfilter-persistent; then netfilter-persistent save; fi

id thepropertist 2>/dev/null || useradd --system --no-create-home --shell /usr/sbin/nologin thepropertist
mkdir -p /opt/thepropertist/releases /etc/thepropertist
chmod 700 /etc/thepropertist

cat > /etc/systemd/system/thepropertist.service <<'UNIT'
[Unit]
Description=The Propertist API
After=network-online.target
Wants=network-online.target

[Service]
User=thepropertist
WorkingDirectory=/opt/thepropertist/current
EnvironmentFile=/etc/thepropertist/env
Environment=NODE_ENV=production
ExecStart=/usr/bin/node dist/main.js
Restart=always
RestartSec=5
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable thepropertist

cat > /etc/nginx/sites-available/default <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }
}
NGINX
nginx -t
systemctl enable nginx
systemctl restart nginx
touch /opt/thepropertist/.setup-done
