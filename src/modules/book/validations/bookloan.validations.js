/**
 * @BookLoanValidations 
 */

const Joi = require("@hapi/joi");
module.exports = class BookLoanValidations {

  constructor() {

  }
  /**
   * CreateValidation 
   */
  static CreateValidation(data) {
    const validationSchema = {
      book: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow('').allow(null),
      customer: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow('').allow(null),
      returnDate: Joi.date().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }
  /**
   * UpdateValidation 
   */
  static UpdateValidation(data) {
    const validationSchema = {
      book: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow('').allow(null),
      customer: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).allow('').allow(null),
      returnDate: Joi.date().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }

}