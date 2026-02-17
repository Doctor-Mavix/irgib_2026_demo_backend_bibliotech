const mongoose = require("mongoose");
const uniqueValidator = require('mongoose-unique-validator');
const slug = require('mongoose-slug-updater');
const softDeletePlugin = require('../../../shared/plugins/softDeletePlugin');
const helperMethod = new(require("../../../shared/utils/helper.utils"))();


const Schema = new mongoose.Schema({

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: false,
    ref: "Admin"
  },

  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: false,
    ref: "Admin"
  },

  deletedBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: false,
    ref: "Admin"
  },

  name: {
    type: String,
    required: false,
    trim: true,
  },

  author: {
    type: String,
    required: false,
    trim: true,
  },

  isbn: {
    type: Number,
    required: false,
    unique: true,
  },

  summary: {
    type: String,
    required: false,
    maxlength: 500,
  },

  publicationDate: {
    type: Date,
    required: false,
  },

  publishingHouse: {
    type: String,
    required: false,
  },

  isAvailable: {
    type: Boolean,
    required: false,
    _isExcludedFromInput: true,
    default: true,
  },
}, {
  timestamps: true
});

const dateFields = [];

Schema.plugin(slug);
Schema.plugin(uniqueValidator, {
  message: '{PATH} already exists.'
});
Schema.plugin(softDeletePlugin);

Schema.post("find", async function(docs, next) {
  if (docs && Array.isArray(docs)) {
    for (const item of docs) {
      if (item) {
        helperMethod.dateFieldsFormatAlgo(item, dateFields); // Added await
      }
    }
  }
  if (typeof next === 'function') {
    next();
  }
});

Schema.post("findOne", async function(doc, next) {
  if (doc) {
    helperMethod.dateFieldsFormatAlgo(doc, dateFields);
  }
  if (typeof next === 'function') {
    next();
  }
});


module.exports = mongoose.model("Book", Schema);