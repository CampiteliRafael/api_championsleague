# 🚀 Guia de Deploy - Champions League API

## 📋 Pré-requisitos para Deploy

- Node.js 16+ instalado no servidor
- PM2 para gerenciamento de processos (recomendado)
- Nginx para proxy reverso (opcional)
- Certificado SSL (recomendado para produção)

## 🔧 Configuração para Produção

### 1. Variáveis de Ambiente

Crie um arquivo `.env.production`:

```env
# Server Configuration
PORT=3000
NODE_ENV=production

# API Configuration
API_VERSION=v1
API_PREFIX=/api

# Rate Limiting (mais restritivo em produção)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=50

# CORS (especifique domínios específicos)
CORS_ORIGIN=https://seudominio.com,https://www.seudominio.com

# Logging
LOG_LEVEL=error
```

### 2. Build para Produção

```bash
# Instalar dependências de produção
npm ci --only=production

# Compilar TypeScript
npm run build

# Verificar se a build foi bem-sucedida
ls -la dist/
```

## 🌐 Deploy com PM2

### 1. Instalar PM2

```bash
npm install -g pm2
```

### 2. Configurar PM2

Crie um arquivo `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'champions-league-api',
    script: 'dist/server.js',
    instances: 'max', // Usar todos os cores disponíveis
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development'
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};
```

### 3. Iniciar com PM2

```bash
# Criar diretório de logs
mkdir logs

# Iniciar aplicação
pm2 start ecosystem.config.js --env production

# Verificar status
pm2 status

# Ver logs
pm2 logs champions-league-api

# Monitoramento
pm2 monit
```

### 4. Configurar PM2 para iniciar no boot

```bash
pm2 startup
pm2 save
```

## 🔒 Configuração do Nginx

### 1. Instalar Nginx

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nginx

# CentOS/RHEL
sudo yum install nginx
```

### 2. Configurar Virtual Host

Crie `/etc/nginx/sites-available/champions-league-api`:

```nginx
server {
    listen 80;
    server_name seudominio.com www.seudominio.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name seudominio.com www.seudominio.com;

    # SSL Configuration
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security Headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Gzip Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Rate Limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req zone=api burst=20 nodelay;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Health check endpoint (sem rate limiting)
    location /api/v1/health {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Static files caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3. Ativar configuração

```bash
# Criar link simbólico
sudo ln -s /etc/nginx/sites-available/champions-league-api /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Recarregar Nginx
sudo systemctl reload nginx
```

## 🐳 Deploy com Docker

### 1. Dockerfile

```dockerfile
FROM node:18-alpine

# Criar diretório da aplicação
WORKDIR /usr/src/app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production

# Copiar código fonte
COPY . .

# Compilar TypeScript
RUN npm run build

# Criar usuário não-root
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Mudar ownership dos arquivos
RUN chown -R nodejs:nodejs /usr/src/app
USER nodejs

# Expor porta
EXPOSE 3000

# Comando para iniciar
CMD ["node", "dist/server.js"]
```

### 2. Docker Compose

```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    restart: unless-stopped
    volumes:
      - ./logs:/usr/src/app/logs
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/v1/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - api
    restart: unless-stopped
```

### 3. Comandos Docker

```bash
# Build da imagem
docker build -t champions-league-api .

# Executar container
docker run -d -p 3000:3000 --name champions-api champions-league-api

# Com Docker Compose
docker-compose up -d

# Ver logs
docker logs champions-api

# Parar containers
docker-compose down
```

## 📊 Monitoramento

### 1. Health Checks

Configure health checks para monitorar a API:

```bash
# Script de health check
#!/bin/bash
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/v1/health)
if [ $response -eq 200 ]; then
    echo "API is healthy"
    exit 0
else
    echo "API is unhealthy (HTTP $response)"
    exit 1
fi
```

### 2. Logs

Configure rotação de logs:

```bash
# Instalar logrotate
sudo apt install logrotate

# Configurar rotação
sudo nano /etc/logrotate.d/champions-league-api
```

```
/path/to/your/app/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 nodejs nodejs
    postrotate
        pm2 reload champions-league-api
    endscript
}
```

### 3. Alertas

Configure alertas para monitorar a aplicação:

```bash
# Script de monitoramento
#!/bin/bash
if ! pm2 describe champions-league-api > /dev/null; then
    echo "API is down! Restarting..."
    pm2 restart champions-league-api
    # Enviar alerta por email/Slack
fi
```

## 🔄 Deploy Automatizado

### 1. Script de Deploy

```bash
#!/bin/bash
set -e

echo "🚀 Iniciando deploy da Champions League API..."

# Backup da versão atual
if [ -d "backup" ]; then
    rm -rf backup
fi
cp -r dist backup

# Pull do código
git pull origin main

# Instalar dependências
npm ci --only=production

# Build
npm run build

# Restart da aplicação
pm2 restart champions-league-api

# Verificar se está funcionando
sleep 5
if curl -f http://localhost:3000/api/v1/health; then
    echo "✅ Deploy realizado com sucesso!"
    rm -rf backup
else
    echo "❌ Deploy falhou! Restaurando backup..."
    rm -rf dist
    mv backup dist
    pm2 restart champions-league-api
    exit 1
fi
```

### 2. GitHub Actions

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Build
      run: npm run build
      
    - name: Deploy to server
      uses: appleboy/ssh-action@v0.1.5
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.KEY }}
        script: |
          cd /path/to/your/app
          git pull origin main
          npm ci --only=production
          npm run build
          pm2 restart champions-league-api
```

## 🔐 Segurança em Produção

### 1. Firewall

```bash
# Configurar UFW
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 2. Fail2Ban

```bash
# Instalar Fail2Ban
sudo apt install fail2ban

# Configurar para Nginx
sudo nano /etc/fail2ban/jail.local
```

```ini
[nginx-http-auth]
enabled = true

[nginx-limit-req]
enabled = true
```

### 3. Atualizações de Segurança

```bash
# Configurar atualizações automáticas
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```

## 📈 Otimização de Performance

### 1. Node.js

```bash
# Configurar limites de memória
export NODE_OPTIONS="--max-old-space-size=2048"

# Usar cluster mode
pm2 start ecosystem.config.js --env production
```

### 2. Nginx

```nginx
# Configurações de performance no nginx.conf
worker_processes auto;
worker_connections 1024;
keepalive_timeout 65;
client_max_body_size 10M;
```

### 3. Sistema

```bash
# Aumentar limites de file descriptors
echo "* soft nofile 65536" >> /etc/security/limits.conf
echo "* hard nofile 65536" >> /etc/security/limits.conf
```

## 🆘 Troubleshooting

### Problemas Comuns

1. **API não responde**
   ```bash
   pm2 logs champions-league-api
   pm2 restart champions-league-api
   ```

2. **Erro de memória**
   ```bash
   pm2 restart champions-league-api
   # Verificar configuração de memória
   ```

3. **Nginx 502 Bad Gateway**
   ```bash
   sudo nginx -t
   sudo systemctl status nginx
   sudo systemctl restart nginx
   ```

4. **SSL/TLS issues**
   ```bash
   # Verificar certificados
   openssl x509 -in certificate.crt -text -noout
   ```

---

**🎉 Sua Champions League API está pronta para produção!**