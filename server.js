require("dotenv/config")
const express = require('express');
const userRoute = require("./routes/user.routes")
const {connectMongoDb} = require("./db/connection");

const app = express();
const PORT = process.env.PORT || 3000;

//----------------MongoDB Connection
connectMongoDb(process.env.MONGODB_URL)


//----------------Middleware
app.use(express.json())





//----------------Health check
app.get('/', (req, res) => {
  res.status(200).send('Health check passed: Server is is is acctive.');
});
 
//----------------Routes
app.use("/user", userRoute)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});