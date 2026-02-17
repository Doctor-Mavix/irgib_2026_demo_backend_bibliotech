/**
 * @CustomerServices
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class CustomerServices extends CoreServices {

  constructor() {
    super();
    this.Customer = require("../../customer/models/customer.model");
    this.CustomerResources = require("../../customer/resources/customer.resources");
  }
  /**
   * @instanceAlreadyExist
   */
  instanceAlreadyExist = async (payload, session = null) => {
    return await this.SessionManager.executeQueryHookWithSession(this.Customer.findOne({
      // your condition
      name: payload.name,
    }), session)
  };
  /**
   * @findOrCreate
   */
  findOrCreate = async (payload, profile, session = null) => {
    const customerExist = await this.instanceAlreadyExist(payload, session)

    let save
    if (customerExist) {
      save = customerExist
    } else {
      save = await this.create(payload, profile, session)
    }

    return save
  };
  /**
   * @create
   */
  create = async (payload, profile, session = null) => {
    const options = session ? {
      session
    } : {}

    const schema = {}
    if (this.HelperMethods.issetData(payload.fullName)) {
      schema.fullName = this.HelperMethods.getValidTrimData(payload.fullName);
    }
    if (this.HelperMethods.issetData(payload.phoneNumber)) {
      schema.phoneNumber = this.HelperMethods.getValidTrimData(payload.phoneNumber);
    }
    if (this.HelperMethods.issetData(payload.signature)) {

      schema.signature = this.HelperMethods.getValidTrimData(payload.signature);

    }

    schema.admin = profile._id;

    const customer = new this.Customer(schema);
    const save = await customer.save(options);

    return save
  };
  /**
   * @update
   */
  update = async (query, payload, profile, session = null) => {
    const options = session ? {
      session
    } : {
      new: true
    };
    const oldPaths = [];

    const customer = await this.SessionManager.executeQueryHookWithSession(this.Customer.findOne(query), session);

    if (!customer) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this customer'))

    const schema = {}
    if (this.HelperMethods.issetData(payload.fullName)) {
      schema.fullName = this.HelperMethods.getValidTrimData(payload.fullName);
    }
    if (this.HelperMethods.issetData(payload.phoneNumber)) {
      schema.phoneNumber = this.HelperMethods.getValidTrimData(payload.phoneNumber);
    }
    if (this.HelperMethods.issetData(payload.signature)) {

      schema.signature = this.HelperMethods.getValidTrimData(payload.signature);
      if (customer.signature) {
        oldPaths.push(customer.signature);
      }

    }

    schema.admin = profile._id;

    const data = await this.Customer.findOneAndUpdate({
        _id: customer._id
      },
      schema, options
    );



    this.HelperMethods.deletePaths(oldPaths)


    return data
  };
  /**
   * @delete
   */
  delete = async (query, profile, session = null) => {
    const oldPaths = [];

    const customer = await this.SessionManager.executeQueryHookWithSession(this.Customer.findOne(query), session);
    if (!customer) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this customer'))
    if (customer.signature) {
      oldPaths.push(customer.signature);
    }

    await customer.softDelete(profile._id, session);
    this.HelperMethods.deletePaths(oldPaths)

    return customer
  };
  /**
   * @findById
   */
  findById = async (id, session = null) => {
    const customer = await this.SessionManager.executeQueryHookWithSession(this.Customer.findOne({
      _id: id
    }), session)

    if (!customer) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this customer'))

    return await this.CustomerResources.ref(customer)
  };
  /**
   * @getList
   */
  getList = async (querySchema, match = {
    matchAdmin: {}
  }, session = null) => {
    const {
      matchAdmin,
    } = match
    const data = []
    const customerFindData = await this.SessionManager.executeQueryHookWithSession(this.Customer.find(querySchema).populate({
      path: "admin",
      match: matchAdmin
    }), session)

    for (const item of customerFindData) {
      if (item
        //&&item.admin
      ) {
        data.push(await this.CustomerResources.collection(item))
      }
    }

    return data
  };
  /**
   * @findOne
   */
  findOne = async (querySchema, session = null) => {
    let data = null

    const customerFindOneData = await this.SessionManager.executeQueryHookWithSession(this.Customer.findOne(querySchema).populate({
      path: "admin",
    }), session)

    if (customerFindOneData) {
      data = await this.CustomerResources.collection(customerFindOneData)
    }

    return data
  };
  /**
   * @getPaginatedList
   */
  getPaginatedList = async (inputPipeline, options) => {
    const {
      perPage,
      page,
      route,
      query,
      countDocumentSchema
    } = options

    const servicePipeline = [{
        $lookup: {
          from: "admins",
          localField: "admin",
          foreignField: "_id",
          as: "admin"
        }
      },

      {
        $addFields: {
          admin: {
            $ifNull: [{
              $arrayElemAt: ['$admin', 0]
            }, null]
          }
        }
      },
      {
        $unwind: {
          path: '$admin',
          preserveNullAndEmptyArrays: true
        }
      },

    ];
    const paginationResponse = await this.getPaginateAggregateDataService({
      Model: this.Customer,
      perPage: perPage,
      page: page,
      query: query,
      route: route,
      pipeline: servicePipeline.concat(inputPipeline),
      countDocumentSchema: countDocumentSchema

    })

    const response = paginationResponse.data

    const data = await Promise.all(
      response.map(item => this.CustomerResources.collection(item))
    );


    return {
      "page": Number(page),
      "totalPages": paginationResponse.totalPages,
      "totalItems": paginationResponse.totalItems,
      "perPage": perPage,
      "nextLink": paginationResponse.nextLink,
      "prevLink": paginationResponse.prevLink,
      "data": data
    }
  };

}