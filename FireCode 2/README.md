![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TypeScript React](https://img.shields.io/badge/typescript%20react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/mongodb-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/mongoose-%234ea94b.svg?style=for-the-badge&logo=mongoose&logoColor=white)
![Node.js](https://img.shields.io/badge/node.js-%23339933.svg?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwind%20css-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

# FireCode

FireCode is a clone of LeetCode, a platform for developers to practice coding problems and improve their skills. This project was created as a full-stack project _(my first full-stack project)_ using Express, MongoDB, Mongoose, TypeScript,TypeScript React (TSX), CSS3, and Tailwind CSS.

# Demo

You can see the live demo of website at https://fire-code.vercel.app.

# Installation

## Requirements
- Node.js 18 or later
- MongoDB running locally or a MongoDB Atlas connection string

## 1. Configure the backend

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and set:
- `MONGODB_URI`: your MongoDB connection string
- `ACCESS_TOKEN_SECRET`: a long random secret
- `PORT=5001`
- `CLIENT_ORIGIN=http://localhost:3000`

Start the backend:

```bash
npm start
```

The API runs at `http://localhost:5001`.

## 2. Configure and start the frontend

In a second terminal:

```bash
cd client
npm install
```

Copy `client/.env.example` to `client/.env` if you need to change the API URL. The default is `http://localhost:5001`.

Start the frontend:

```bash
npm start
```

Open `http://localhost:3000`.

Never commit your `.env` files. Use `.env.example` as a template and provide your own MongoDB URI and JWT secret.

# Features

-   User authentication: Users can create an account, log in, and log out, delete account.
-   Coding problems: Users can browse coding problems, submit solutions.
-   User profile: Users can view their profile, including their solved problems and submissions.

# Technologies Used

-   Express: A web framework for Node.js
-   MongoDB: A NoSQL database
-   Mongoose: A MongoDB object modeling tool
-   TypeScript: A typed superset of JavaScript
-   TypeScript React: A JavaScript library for building user interfaces with TypeScript
-   Tailwind CSS: A utility-first CSS framework
-   CSS: A stylesheet language used to describe the presentation of a document written in HTML or XML

# Server Dependencies

-   acorn
-   bad-words
-   bcrypt
-   cors
-   dotenv
-   express
-   jsonwebtoken
-   mongodb
-   mongoose
-   typescript

# Client Dependencies

-   @uiw/codemirror-extensions-langs
-   @uiw/codemirror-theme-tokyo-night
-   @uiw/react-codemirror
-   axios
-   markdown-it
-   react
-   react-dom
-   react-router-dom
-   react-scripts
-   react-type-animation
-   typescript
-   web-vitals

# Contributing

Contributions are welcome! If you find a bug or have a feature request, please create an issue on GitHub. If you would like to contribute code, please fork the repository and create a pull request.

# License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE.md) file for details.

# Acknowledgments

This project was inspired by LeetCode.
Thanks to the creators of Express, MongoDB, Mongoose, TypeScript, and React.


## Local setup (macOS with MongoDB Compass)

1. Make sure the MongoDB Community Server is running locally. Compass is a GUI client; opening Compass alone does not start the database server.
2. In Terminal 1:
   ```bash
   cd FireCode/server
   npm install
   npm start
   ```
   The included `server/.env` uses `mongodb://127.0.0.1:27017/firecode_db` and port `5001`.
3. In Terminal 2:
   ```bash
   cd FireCode/client
   npm install
   npm start
   ```
4. Open http://localhost:3000.

If MongoDB is not running, start the MongoDB Community Server service first. In Compass, connect to `mongodb://127.0.0.1:27017`.
