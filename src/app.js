const express = require('express');
const app = express();
const port = 8081;

const knex = require('knex')(require('../knexfile.js')['development'])
/*
create a configuration file so that knex can create the connection
  our postgres database.
  create connection file -> make sure pg db has started with an exisitng db
  to connect to.
 */

app.get('/', (req, res) => {
  res.send('Application up and running.')
})

app.listen(port, () => {
  console.log(`server running on port ${port}`);
})

app.get('/pets', (req, res) => {
  knex('pet').select('*').then(data => {
    let petNames = data.map(pet => pet.name);
    res.json(petNames);
  })
})