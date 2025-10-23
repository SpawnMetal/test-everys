const express = require('express')
const jsonfile = require('jsonfile')
var cors = require('cors')
const app = express()

const myLogger = function (req, res, next) {
  console.log('LOGGED')
  next()
}

app.use(cors())
app.use(myLogger)

app.get('/api', function (req, res) {
  res.json(jsonfile.readFileSync(`${__dirname}/example.json`))
})

app.listen(3001)
