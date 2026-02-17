/**
 * @CustomerController 
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class CustomerController extends CoreServices {

  constructor() {
    super()

    this.CustomerServices = new(require("../../customer/services/customer.services"))();
    this.CustomerValidations = require("../../customer/validations/customer.validations");
  }
  /**
   * Customer Create
   * ******************
   * @name create
   * @route  POST /customer
   * @type 
   * @description 
   * ******************
   * 
   */
  create = async (req, res) => {
    // Validate data
    const {
      error
    } = this.CustomerValidations.CreateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;


    const payload = {
      ...req.body
    }



    if (req.file && req.file.path) {
      payload.signature = req.file.path;
    }

    const save = await this.CustomerServices.create(payload, profile);

    res.json({
      data: save,
      success: true,
      message: this.SUCCESS_MESSAGES.CREATED_SUCCESSFULLY('Customer')
    })
  };
  /**
   * Customer Update
   * ******************
   * @name update
   * @route  PUT /customer/:id
   * @type 
   * @description 
   * ******************
   * 
   */
  update = async (req, res) => {
    // Validate data
    const {
      error
    } = this.CustomerValidations.UpdateValidation(req.body);
    if (error) throw new this.ValidationError(error.details[0].message);

    const profile = req.admin;

    const query = {
      _id: req.params.id,
    }


    const payload = {
      ...req.body
    }



    if (req.file && req.file.path) {
      payload.signature = req.file.path;
    }

    const customer = await this.CustomerServices.update(query, payload, profile);

    res.json({
      data: customer,
      success: true,
      message: this.SUCCESS_MESSAGES.UPDATED_SUCCESSFULLY('Customer')
    })
  };
  /**
   * Customer Delete
   * ******************
   * @route  DELETE /customer/:id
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

    const data = await this.CustomerServices.delete(query, profile)

    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.DELETED_SUCCESSFULLY('Customer')
    })
  };
  /**
   * Customer FindAll
   * ******************
   * @name findAll
   * @route  GET /customer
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
      route: "/customer",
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
    if (query.fullName) {
      querySchema.push({
        fullName: {
          $regex: ".*" + query.fullName + ".*",
          $options: "i",
        }
      })

    }
    if (query.phoneNumber) {
      querySchema.push({
        phoneNumber: {
          $regex: ".*" + query.phoneNumber + ".*",
          $options: "i",
        }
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


    const output = await this.CustomerServices.getPaginatedList(pipeline, options)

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
   * Customer FindOne
   * ******************
   * @name findOne
   * @route  GET /customer/:id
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

    const data = await this.CustomerServices.findOne(querySchema)
    if (!data) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this customer'), this.ERROR_CODES.CAN_NOT_FIND, this.STATUS_CODES.NOT_FOUND)
    res.json({
      data: data,
      success: true,
      message: this.SUCCESS_MESSAGES.RETRIEVED_SUCCESSFULLY('Customer')
    })
  };

}