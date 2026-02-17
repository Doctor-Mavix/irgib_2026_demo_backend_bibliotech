/**
 * @CustomerValidations 
 */

const Joi = require("@hapi/joi");
module.exports = class CustomerValidations {

  constructor() {

  }
  /**
   * CreateValidation 
   */
  static CreateValidation(data) {
    const validationSchema = {
      fullName: Joi.string().allow('').allow(null),
      phoneNumber: Joi.string().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }
  /**
   * UpdateValidation 
   */
  static UpdateValidation(data) {
    const validationSchema = {
      fullName: Joi.string().allow('').allow(null),
      phoneNumber: Joi.string().allow('').allow(null),
    }


    const schema = Joi.object(validationSchema);

    return schema.validate(data);
  }

}