const mongoose = require('mongoose')
const URI = 'mongodb+srv://lakshya11rathour_db_user:princerathour7451884542@cluster0.k0beoz8.mongodb.net/hotelapp'

mongoose.connect(URI).then(()=>{
    console.log('database connected')
});