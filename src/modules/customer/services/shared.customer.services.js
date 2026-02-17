module.exports = class SharedCustomerServices {

  constructor() {

  }
  /**
   * @createCustomer
   */
  createCustomer = async (payload, profile, session = null) => {
    const CustomerServices = new(require("./customer.services"))();
    return await CustomerServices.create(payload, profile, session);
  };
  /**
   * @updateCustomer
   */
  updateCustomer = async (query, payload, profile, session = null) => {
    const CustomerServices = new(require("./customer.services"))();
    return await CustomerServices.update(query, payload, profile, session);
  };
  /**
   * @deleteCustomer
   */
  deleteCustomer = async (query, profile, session = null) => {
    const CustomerServices = new(require("./customer.services"))();
    return await CustomerServices.delete(query, profile, session);
  };
  /**
   * @findCustomerById
   */
  findCustomerById = async (id, session = null) => {
    const CustomerServices = new(require("./customer.services"))();
    return await CustomerServices.findById(id, session);
  };
  /**
   * @getCustomerList
   */
  getCustomerList = async (querySchema, match = {
    matchAdmin: {}
  }, session = null) => {
    const CustomerServices = new(require("./customer.services"))();
    return await CustomerServices.getList(querySchema, match, session);
  };

}