const mongoose = require('mongoose');


const Schema = new mongoose.Schema({
    residence_type : {
        type : String,
        required : true
    },
    status : {
        type : String,
        required : true
    }
});

module.exports = mongoose.model('Data', Schema);