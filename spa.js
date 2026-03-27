var express = require('express');
var app = express()
var path = require('path')
const routes = require ('./routes/routes')
const bodyParser = require('body-parser');
require('dotenv').config();
const cors = require('cors');

const port = process.env.port || 5000

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/media', express.static('G:\\premier\\server_V2\\global\\media'))

app.use(cors());
app.options('*', cors());

app.set('views', __dirname + '/dist');
app.engine('html', require('ejs').renderFile);

app.use(express.static('dist'));


app.get('*', function (req, res) {     res.status(200).sendFile(path.join(__dirname+'/dist', '/index.html')); })
app.use(routes)



app.listen(port, ()=>{
  console.log(`server started at ${port}`)
})

