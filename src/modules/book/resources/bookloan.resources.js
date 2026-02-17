/**
 * @BookLoanResources 
 */
module.exports = class BookLoanResources {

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
      book: model.book,
      customer: model.customer,
      returnDate: model.returnDate,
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
      returnDate: model.returnDate,
    }

    return schema
  }

}