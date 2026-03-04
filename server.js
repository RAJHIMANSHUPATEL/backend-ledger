const app = require("./src/app")
require("dotenv").config()
const connectToDB = require("./src/config/db")
const port = 3000;

// DB Connection
connectToDB();

app.listen(port , ()=> {
    console.log(`Server is running on port ${port}`)
})