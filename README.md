# Calligraphy Corner 🎨🖋️  
A Digital Home for Timeless Calligraphy  

Welcome to **Calligraphy Corner**, a beautifully designed **MERN stack** e-commerce platform that brings calligraphy art to life.  

<!-- /***jaybee***/ -->
## Features

- Shop with category filter and price sort, product pages with discounts
- Cart and checkout - Cash on Delivery for now
- Accounts - register, login, forgot / reset password by mail, change password, delete account
- My Orders - track orders and cancel them before they are shipped
- Admin - add, edit and delete items with pictures, see all orders and update their status
- Contact form that mails the shop
- Works on mobile, tablet and desktop

**Stack:** React (CRA), Node + Express, MongoDB + Mongoose, JWT in an httpOnly cookie, Cloudinary for pictures, Nodemailer (Gmail)

## Folders

- `CCB` - backend (Express api)
- `CCF` - frontend (React)

## Run it locally

You need Node and MongoDB running on your machine (or a MongoDB Atlas url).

Backend:

```bash
cd CCB
cp .env.example .env   # put any long random text in SECRET_KEY
npm install
npm run dev            # http://localhost:4011
```

Frontend:

```bash
cd CCF
npm install
npm start              # http://localhost:3000
```

Locally you can leave the mail and Cloudinary values empty in `.env` - mails (reset password, orders, contact) get printed in the backend terminal and item pictures are saved in `CCB/CCuploads`.

### Making the admin

Register on the site like a normal user, then from `CCB`:

```bash
npm run make-admin your@email.com
```

Login again and you'll land on the admin profile (add items, admin shop, orders).

## Deploy

**Backend** (Render / Railway or any Node host)

- root folder `CCB`, start command `npm start`
- add the values from `.env.example` as environment variables, with `NODE_ENV=production` and `CLIENT_URL=https://your-site.vercel.app`
- use a MongoDB Atlas url for `MONGO_URI`
- Render's free plan blocks smtp, so there use `BREVO_API_KEY` (free Brevo account, `MAILER_USER` added as a sender) instead of `MAILER_PASS`

**Frontend** (Vercel)

- root folder `CCF`
- environment variable `REACT_APP_API_URL=/api`
- in `CCF/vercel.json` replace `YOUR-BACKEND-URL` with the backend url

Vercel passes `/api/...` to the backend, so the login cookie stays on the same site (needed for Safari / iPhone).
