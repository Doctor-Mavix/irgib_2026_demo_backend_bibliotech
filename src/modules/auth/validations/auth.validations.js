/**
 * @AuthValidations - Validation service for authentication operations
 */

const CoreServices = require("../../../shared/services/core.services");
module.exports = class AuthValidations extends CoreServices {

  constructor() {
    super();
    this.AuthEnum = require("../enums/auth.enum");
    this.IdentifierAuthEnum = require("../enums/identity.auth.enum");
  }
}