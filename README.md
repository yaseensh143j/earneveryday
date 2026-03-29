# EARN EVERYDAY - Deployment Guide

This is a full-stack earning platform built with React, Express, and SQLite.

## 🚀 How to Run Locally
1. Install Node.js on your computer.
2. Open your terminal in this folder.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the website.
5. Open `http://localhost:3000` in your browser.

## 🌐 How to Publish (Hosting)
Since this app uses a database, you **cannot** host it on static sites like GitHub Pages or Netlify. You must use a Node.js host.

### Recommended: Railway.app or Render.com
1. Create an account on [Railway.app](https://railway.app).
2. Upload this entire folder to a new GitHub repository.
3. Connect your GitHub to Railway.
4. Railway will automatically detect the `package.json` and start the server.
5. **Important**: Set an environment variable `JWT_SECRET` in the hosting dashboard for security.

---

## Urdu Guide (Urdu Mein Malomat)

Ye website sirf `index.html` open karne se nahi chalegi. Isay chalane ke liye Node.js chahiye.

1. **Local Chalane Ke Liye**: `npm install` karein aur phir `npm run dev` likhein.
2. **Hosting**: Isay **Railway.app** ya **Render.com** par host karein. 
3. **Database**: Ye website `app.db` file mein sara data save karti hai. Jab aap isay host karein to check karein ke host "Persistent Storage" allow karta hai taake data delete na ho.
