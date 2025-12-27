const express = require('express');
// const phones = require('phones');
const cors = require('cors');
const phones = require('./phones.json');
const app = express();
const port = 5000;

app.use(cors());

app.get('/', (req, res) => {
    // res.send('my phone information coming soon');
    res.send('my phones server coming soon');
});

app.get('/phones', (req, res)=>{
    res.send(phones);
})

app.get('/phones/:id', (req, res)=>{
    // const id = req.params.id;
    const id = parseInt(req.params.id)
    console.log('I need data for id: ', id);
    const phone = phones.find(phone => phone.id === id) || {};
    res.send(phone);
})


app.listen(port, ()=>{
  console.log(`My phone server is running on port: ${port}`);
})