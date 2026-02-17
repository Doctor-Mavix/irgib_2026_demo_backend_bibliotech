/**
 * @BookValidations 
 */

const Joi = require("@hapi/joi");
module.exports = class BookValidations {

  constructor() {

  }
  /**
   * CreateValidation 
   */
  static CreateValidation(data) {
    const validationSchema = {
      name: Joi.string().allow('').allow(null),
      author: Joi.string().allow('').allow(null),
      isbn: Joi.number().allow('').allow(null),
      summary: Joi.string().max(500).allow('').allow(null),
      publicationDate: Joi.date().allow('').allow(null),
      publishingHouse: Joi.string().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }
  /**
   * UpdateValidation 
   */
  static UpdateValidation(data) {
    const validationSchema = {
      name: Joi.string().allow('').allow(null),
      author: Joi.string().allow('').allow(null),
      isbn: Joi.number().allow('').allow(null),
      summary: Joi.string().max(500).allow('').allow(null),
      publicationDate: Joi.date().allow('').allow(null),
      publishingHouse: Joi.string().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }

}