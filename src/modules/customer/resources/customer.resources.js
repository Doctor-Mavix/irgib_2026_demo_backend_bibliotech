/**
 * @CustomerResources 
 */
module.exports = class CustomerResources {

  constructor() {

  }
  /**
   * @collection
   */
  static async collection(model, filter = {}) {
    if (!model) return null
    const {} = filter

    const schema = {
      _id: model._id,
      admin: model.admin,
      fullName: model.fullName,
      phoneNumber: model.phoneNumber,
      signature: model.signature ? process.env.BASE_URL + "/" + model.signature : null,
    }

    return schema
  }
  /**
   * @ref 
   */
  static async ref(model, filter = {}) {
    if (!model) return null

    const schema = {
      _id: model._id,
      fullName: model.fullName,
      phoneNumber: model.phoneNumber,
      signature: model.signature ? process.env.BASE_URL + "/" + model.signature : null,
    }

    return schema
  }

}