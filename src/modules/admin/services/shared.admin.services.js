module.exports = class SharedAdminServices {

  constructor() {

  }
  /**
   * @createAdmin
   */
  createAdmin = async (payload, session = null) => {
    const AdminServices = new(require("./admin.services"))();
    return await AdminServices.create(payload, session);
  };
  /**
   * @updateAdmin
   */
  updateAdmin = async (query, payload, profile, session = null) => {
    const AdminServices = new(require("./admin.services"))();
    return await AdminServices.update(query, payload, profile, session);
  };
  /**
   * @deleteAdmin
   */
  deleteAdmin = async (query, profile, session = null) => {
    const AdminServices = new(require("./admin.services"))();
    return await AdminServices.delete(query, profile, session);
  };
  /**
   * @findAdminById
   */
  findAdminById = async (id, session = null) => {
    const AdminServices = new(require("./admin.services"))();
    return await AdminServices.findById(id, session);
  };
  /**
   * @getAdminList
   */
  getAdminList = async (querySchema, match = {
    matchIdentity: {}
  }, session = null) => {
    const AdminServices = new(require("./admin.services"))();
    return await AdminServices.getList(querySchema, match, session);
  };

}