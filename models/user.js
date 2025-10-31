const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  prenom: "Sara",
  nom: "Ceppic",
  email: Sara@ceppic.com ,
  age: 30ans,
  adresse:  {
    rue: 15 rue ceppic,
    ville: Isneauville,
    pays: France,
  },
});

module.exports = mongoose.model('User', userSchema);