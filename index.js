const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter' , (req, res) => {
    res.send('rishikadotcom')
})

app.get('/login' , (req, res) =>{
    res.send('<h1>This is the login page</h1>')
})

app.get('/youtube' , (req, res) => {
    res.send('chai Aur code')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

