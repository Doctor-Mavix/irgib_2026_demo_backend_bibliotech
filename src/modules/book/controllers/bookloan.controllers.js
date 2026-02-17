/**
 * @BookLoanController 
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class BookLoanController extends CoreServices {

  constructor() {
    super()

    this.BookLoanServices = new(require("../../book/services/bookloan.services"))();
    this.BookLoanValidations = require("../../book/validations/bookloan.validations");
  }
  /**
   * BookLoan Create
   * ******************
   * @name create
   * @route  POST /bookloan
   * @type 
   * @description 
   * ******************
   * 
   */
  create = async (req, res) => {
    // Validate data
    const {
      error
    } = this.BookLoanValidations.CreateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;


    const payload = {
      ...req.body
    }

    const save = await this.BookLoanServices.create(payload, profile);

    res.json({
      data: save,
      success: true,
      message: this.SUCCESS_MESSAGES.CREATED_SUCCESSFULLY('BookLoan')
    })
  };
  /**
   * BookLoan Update
   * ******************
   * @name update
   * @route  PUT /bookloan/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  update = async (req, res) => {
    // Validate data
    const {
      error
    } = this.BookLoanValidations.UpdateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;

    const query = {
      _id: req.params.id,
    }


    const payload = {
      ...req.body
    }

    const bookloan = await this.BookLoanServices.update(query, payload, profile);

    res.json({
      data: bookloan,
      success: true,
      message: this.SUCCESS_MESSAGES.UPDATED_SUCCESSFULLY('BookLoan')
    })
  };
  /**
   * BookLoan Delete
   * ******************
   * @route  DELETE /bookloan/:id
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

    const data = await this.BookLoanServices.delete(query, profile)

    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.DELETED_SUCCESSFULLY('BookLoan')
    })
  };
  /**
   * BookLoan FindAll
   * ******************
   * @name findAll
   * @route  GET /bookloan
   * @type 
   * @description 
   * ******************
   * 
   */
  findAll = async (req, res) => {
    const profile = req.admin;
    const query = req.query

    const options = {
      perPage: process.env.PAGINATION_TOTAL_PER_PAGE || 10,
      page: 1,
      route: "/bookloan",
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
    if (query.admin) {
      querySchema.push({
        ["admin._id"]: this.HelperMethods.generateObjectId(query.admin)
      })
    }
    if (query.book) {
      querySchema.push({
        ["book._id"]: this.HelperMethods.generateObjectId(query.book)
      })
    }
    if (query.customer) {
      querySchema.push({
        ["customer._id"]: this.HelperMethods.generateObjectId(query.customer)
      })
    }
    if (query.returnDateStart || query.returnDateEnd) {
      querySchema.push({
        returnDate: this.HelperMethods.getPeriodSchema({
          periodStartDate: query.returnDateStart,
          periodEndDate: query.returnDateEnd,
        })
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


    const output = await this.BookLoanServices.getPaginatedList(pipeline, options)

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
   * BookLoan FindOne
   * ******************
   * @name findOne
   * @route  GET /bookloan/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  findOne = async (req, res) => {
    const profile = req.admin;

    const querySchema = {
      _id: req.params.id,
    }

    const data = await this.BookLoanServices.findOne(querySchema)
    if (!data) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'), this.ERROR_CODES.CAN_NOT_FIND, this.STATUS_CODES.NOT_FOUND)
    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.RETRIEVED_SUCCESSFULLY('BookLoan')
    })
  };

}