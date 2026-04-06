# 🚀 Deployment Guide

Deploy your Food Management System to production.

## Local Deployment (Already Done ✅)

### Windows Command Line
```bash
cd "c:\Users\acer\Downloads\ecofeast---smart-food-donation-management - Copy"
npm install
npm start
```

Server will run on `http://localhost:5000`

---

## Cloud Deployment Options

### 1️⃣ Heroku (Free Tier Available)

#### Prerequisites
- Heroku account (heroku.com)
- Git installed
- Heroku CLI installed

#### Steps

1. **Create Procfile:**
```
web: node server.js
```

2. **Create .env for production:**
```
NODE_ENV=production
PORT=5000
```

3. **Initialize Git (if not done):**
```bash
git init
git add .
git commit -m "Initial commit"
```

4. **Create Heroku app:**
```bash
heroku login
heroku create your-app-name
```

5. **Deploy:**
```bash
git push heroku main
```

6. **View logs:**
```bash
heroku logs --tail
```

Your app will be at: `https://your-app-name.herokuapp.com`

---

### 2️⃣ Vercel (Serverless)

#### Steps

1. **Create Vercel account** (vercel.com)

2. **Create vercel.json:**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
```

3. **Connect GitHub and deploy** from Vercel dashboard

---

### 3️⃣ Railway (Simple & Fast)

#### Steps

1. **Create Railway account** (railway.app)

2. **Connect your GitHub repository**

3. **Railway will auto-detect Node.js**

4. **Set environment variables** in dashboard

5. **Deploy automatically on push**

---

### 4️⃣ Render (Recommended)

#### Steps

1. **Create Render account** (render.com)

2. **Connect GitHub repo**

3. **Create New Web Service**

4. **Configure:**
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `node server.js`

5. **Add environment variables**:
   - `NODE_ENV=production`

6. **Deploy**

Your app will be at: `https://your-app.onrender.com`

---

### 5️⃣ DigitalOcean (VPS)

#### Prerequisites
- DigitalOcean account
- SSH key setup
- Ubuntu 20.04+ droplet

#### Steps

1. **SSH into your droplet:**
```bash
ssh root@your_ip
```

2. **Install Node.js:**
```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Install PM2:**
```bash
sudo npm install -g pm2
```

4. **Clone your project:**
```bash
git clone your-repo-url
cd project-folder
npm install
```

5. **Start with PM2:**
```bash
pm2 start server.js --name "food-management"
pm2 save
pm2 startup
```

6. **Install Nginx (reverse proxy):**
```bash
sudo apt-get install -y nginx
```

7. **Configure Nginx:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

8. **Enable SSL with Let's Encrypt:**
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

### 6️⃣ AWS (EC2/Elastic Beanstalk)

#### EC2 Steps

1. **Create EC2 instance** (Ubuntu 20.04)

2. **Connect to instance**

3. **Install dependencies:**
```bash
sudo apt-get update
sudo apt-get install -y nodejs npm nginx
```

4. **Deploy your application**

5. **Configure security groups** (allow port 80, 443, 5000)

6. **Start application** with PM2

---

## Production Checklist

- [ ] Change default port to 80/443
- [ ] Set NODE_ENV=production
- [ ] Use environment variables for configuration
- [ ] Implement authentication
- [ ] Setup HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Setup database (MongoDB/PostgreSQL)
- [ ] Add logging system
- [ ] Setup monitoring and alerts
- [ ] Regular backups
- [ ] Domain setup (custom domain)

---

## Environment Variables

Create `.env` file:
```
NODE_ENV=production
PORT=80
API_URL=https://your-domain.com/api
DATABASE_URL=your-db-url
ALLOWED_ORIGINS=https://your-domain.com,https://www.your-domain.com
```

---

## Database Migration

### From JSON to MongoDB

1. **Install MongoDB:**
```bash
npm install mongoose
```

2. **Update server.js** to use MongoDB instead of JSON

3. **Create migration script** to transfer data

4. **Update API routes** for MongoDB

---

## Monitoring & Logging

### PM2 Monitoring
```bash
pm2 monit
pm2 logs
```

### Application Logging
```bash
npm install winston
```

Add to server.js:
```javascript
const logger = require('winston');
logger.info('Application started');
```

---

## Performance Optimization

### 1. Enable Compression
```javascript
const compression = require('compression');
app.use(compression());
```

### 2. Cache Headers
```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### 3. Database Indexing
Create indexes on frequently searched fields:
- itemName
- category
- expiryDate

---

## Security Recommendations

1. **HTTPS Only** - Use SSL/TLS certificates
2. **Authentication** - Implement JWT or OAuth
3. **Input Validation** - Validate all inputs
4. **Rate Limiting** - Prevent abuse
5. **CORS** - Whitelist origins
6. **Environment Variables** - Don't hardcode secrets
7. **Headers** - Use helmet.js for security headers
8. **SQL Injection** - Use parameterized queries

---

## Backup Strategy

### Daily Backups
```bash
# Backup database daily
0 2 * * * mongodump --out /backups/mongodb_$(date +\%Y\%m\%d)
```

### Cloud Backup
- Use AWS S3 for backup storage
- Enable versioning
- Set lifecycle policies

---

## Domain & SSL

### Using Custom Domain

1. **Buy domain** (namecheap.com, godaddy.com)
2. **Update DNS** to point to your server
3. **Setup SSL certificate** (Let's Encrypt free)
4. **Redirect HTTP to HTTPS**

### Example DNS Records
```
A Record:     your-domain.com      your-server-ip
A Record:     www.your-domain.com  your-server-ip
```

---

## Troubleshooting Deployment

### Port Already in Use
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID process-id /F

# On Linux
lsof -ti:5000 | xargs kill -9
```

### Permission Denied
```bash
sudo chown -R $USER:$USER /path/to/project
chmod -R 755 /path/to/project
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

## Cost Estimation

| Platform | Tier | Price |
|----------|------|-------|
| Heroku | Free (limited) | $50+/month (hobby) |
| Vercel | Free (serverless) | $20+/month |
| Railway | Free | $5+/month |
| Render | Free (limited) | $7+/month |
| DigitalOcean | Droplet | $4-6/month |
| AWS | Free (1 year) | Varies |

---

## Scaling Strategies

### Horizontal Scaling
- Load balancing (nginx, HAProxy)
- Multiple server instances
- Database replication

### Vertical Scaling
- Upgrade server resources
- More RAM and CPU
- SSD storage

---

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        run: git push heroku main
```

---

## Maintenance

### Regular Tasks
- [ ] Monitor server logs
- [ ] Check disk space
- [ ] Update dependencies
- [ ] Review security patches
- [ ] Backup database
- [ ] Monitor performance
- [ ] Update SSL certificates

---

## Support & Monitoring

### Tools to Consider
- Datadog - Application monitoring
- New Relic - Performance monitoring
- Sentry - Error tracking
- Uptime Robot - Uptime monitoring
- Google Analytics - User tracking

---

**Deployment Complete! Your app is now live! 🎉**

For issues, check platform documentation or server logs.
