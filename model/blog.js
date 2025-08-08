const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const blogSchema = new Schema({
    title : {
        type : String,
        required : true
    },
    body : {
        type : String,
        required : true
    },
    coverImgUrl :{
        type : String,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "user",
      },
    
}, {
    timestamps: true,
  });

  const blog = new model('blogs',blogSchema)
  module.exports = blog;