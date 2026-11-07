# ✈️ Travello Tour CRUD API

A simple REST API for managing travel tours (title, location, price, description), built with **Express and MongoDB**.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white)

## 📡 API

| Method | Endpoint | Description |
|:--|:--|:--|
| `GET` | `/api/tours` | Get all tours |
| `POST` | `/api/tours` | Create a tour |
| `PUT` | `/api/tours/:id` | Update a tour |
| `DELETE` | `/api/tours/:id` | Delete a tour |

## 🚀 Getting Started

```bash
git clone https://github.com/alokpaul369-cyber/Simple-Travello-Tour-CRUD-API.git
cd Simple-Travello-Tour-CRUD-API
npm install
```

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Then start the server:

```bash
npm start
```

The server runs at **http://localhost:5000**.

---

<p align="center">Made with ❤️ by <a href="https://github.com/alokpaul369-cyber">Alok Paul</a></p>
