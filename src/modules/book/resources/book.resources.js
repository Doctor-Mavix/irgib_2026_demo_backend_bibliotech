/**
 * @BookResources 
 */
module.exports = class BookResources {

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
      createdBy: model.createdBy,
      updatedBy: model.updatedBy,
      deletedBy: model.deletedBy,
      name: model.name,
      author: model.author,
      isbn: model.isbn,
      summary: model.summary,
      publicationDate: model.publicationDate,
      publishingHouse: model.publishingHouse,
      isAvailable: model.isAvailable,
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
      name: model.name,
      author: model.author,
      isbn: model.isbn,
      summary: model.summary,
      publicationDate: model.publicationDate,
      publishingHouse: model.publishingHouse,
      isAvailable: model.isAvailable,
    }

    return schema
  }

}