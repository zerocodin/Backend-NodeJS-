const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URI)

const userSchema = mongoose.Schema({
    name:String,
    userName:String,
    email:String,
})

const User = mongoose.model('user', userSchema)

module.exports = User