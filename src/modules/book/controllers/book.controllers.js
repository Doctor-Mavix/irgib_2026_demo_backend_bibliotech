/**
 * @BookController 
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class BookController extends CoreServices {

  constructor() {
    super()

    this.BookServices = new(require("../../book/services/book.services"))();
    this.BookValidations = require("../../book/validations/book.validations");
  }
  /**
   * Book Create
   * ******************
   * @name create
   * @route  POST /book
   * @type 
   * @description 
   * ******************
   * 
   */
  create = async (req, res) => {
    // Validate data
    const {
      error
    } = this.BookValidations.CreateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;


    const payload = {
      ...req.body
    }

    const save = await this.BookServices.create(payload, profile);

    res.json({
      data: save,
      success: true,
      message: this.SUCCESS_MESSAGES.CREATED_SUCCESSFULLY('Book')
    })
  };
  /**
   * Book Update
   * ******************
   * @name update
   * @route  PUT /book/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  update = async (req, res) => {
    // Validate data
    const {
      error
    } = this.BookValidations.UpdateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;

    const query = {
      _id: req.params.id,
    }


    const payload = {
      ...req.body
    }

    const book = await this.BookServices.update(query, payload, profile);

    res.json({
      data: book,
      success: true,
      message: this.SUCCESS_MESSAGES.UPDATED_SUCCESSFULLY('Book')
    })
  };
  /**
   * Book Delete
   * ******************
   * @route  DELETE /book/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  delete = async (req, res) => {
    const profile = req.admin;

    const query = {
      _id: req.params.id,
    }

    const data = await this.BookServices.delete(query, profile)

    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.DELETED_SUCCESSFULLY('Book')
    })
  };
  /**
   * Book findAll
   * ******************
   * @name findAll
   * @route  GET /book
   * @type 
   * @description 
   * ******************
   * 
   */
  findAll = async (req, res) => {
    const query = req.query

    const options = {
      perPage: process.env.PAGINATION_TOTAL_PER_PAGE || 10,
      page: 1,
      route: "/book",
      query: query,
      withOutDeletedRestriction: query.withOutDeletedRestriction,
      onlyDeletedData: query.onlyDeletedData,
    }

    if (query.page) {
      options.page = query.page
    }
    if (query.perPage) {
      options.perPage = query.perPage
    }

    let countDocumentSchema = {}

    const querySchema = []
    if (query.createdBy) {
      querySchema.push({
        ["createdBy._id"]: this.HelperMethods.generateObjectId(query.createdBy)
      })
    }
    if (query.updatedBy) {
      querySchema.push({
        ["updatedBy._id"]: this.HelperMethods.generateObjectId(query.updatedBy)
      })
    }
    if (query.deletedBy) {
      querySchema.push({
        ["deletedBy._id"]: this.HelperMethods.generateObjectId(query.deletedBy)
      })
    }
    if (query.name) {
      querySchema.push({
        name: {
          $regex: ".*" + query.name + ".*",
          $options: "i",
        }
      })

    }
    if (query.author) {
      querySchema.push({
        author: {
          $regex: ".*" + query.author + ".*",
          $options: "i",
        }
      })

    }
    if (query.isbn) {
      querySchema.push({
        isbn: Number(query.isbn)
      })
    }
    if (query.isbnLessThanOrEqualTo) {
      querySchema.push({
        isbn: {
          $lte: Number(query.isbnLessThanOrEqualTo)
        }
      })

    } else if (query.isbnLessThan) {
      querySchema.push({
        isbn: {
          $lt: Number(query.isbnLessThan)
        }
      })
    }
    if (query.isbnGreaterThanOrEqualTo) {
      querySchema.push({
        isbn: {
          $gte: Number(query.isbnGreaterThanOrEqualTo)
        }
      })
    } else if (query.isbnGreaterThan) {
      querySchema.push({
        isbn: {
          $gt: Number(query.isbnGreaterThan)
        }
      })
    }
    if (query.summary) {
      querySchema.push({
        summary: {
          $regex: ".*" + query.summary + ".*",
          $options: "i",
        }
      })

    }
    if (query.publicationDateStart || query.publicationDateEnd) {
      querySchema.push({
        publicationDate: this.HelperMethods.getPeriodSchema({
          periodStartDate: query.publicationDateStart,
          periodEndDate: query.publicationDateEnd,
        })
      })
    }
    if (query.publishingHouse) {
      querySchema.push({
        publishingHouse: {
          $regex: ".*" + query.publishingHouse + ".*",
          $options: "i",
        }
      })

    }
    if (query.isAvailable == 'true') {
      querySchema.push({
        isAvailable: true
      })
    }
    if (query.isAvailable == 'false') {
      querySchema.push({
        isAvailable: false
      })
    }


    options.countDocumentSchema = this.convertArrayToObjectQuerySchema(querySchema, countDocumentSchema, {
      ignoredSubPrivateData: true
    })

    const pipeline = []
    if (querySchema.length > 0) {
      pipeline.push({
        $match: {
          $or: [{
            $and: querySchema
          }]
        }
      })
    }


    const output = await this.BookServices.getPaginatedList(pipeline, options)

    res.json({
      page: output.page,
      totalPages: output.totalPages,
      totalItems: output.totalItems,
      perPage: output.perPage,
      data: output.data,
      nextLink: output.nextLink,
      prevLink: output.prevLink,
      success: true,
    })
  };
  /**
   * Book FindOne
   * ******************
   * @name findOne
   * @route  GET /book/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  findOne = async (req, res) => {
    const querySchema = {
      _id: req.params.id,
    }

    const data = await this.BookServices.findOne(querySchema)
    if (!data) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'), this.ERROR_CODES.CAN_NOT_FIND, this.STATUS_CODES.NOT_FOUND)
    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.RETRIEVED_SUCCESSFULLY('Book')
    })
  };

}