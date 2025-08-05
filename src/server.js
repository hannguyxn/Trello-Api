import express from "express"

const app = express()

const hostname = "localhost"
const port = 8080


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port http://${hostname}:${port}`)
})

