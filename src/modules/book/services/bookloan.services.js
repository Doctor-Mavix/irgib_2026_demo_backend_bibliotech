/**
 * @BookLoanServices
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class BookLoanServices extends CoreServices {

    constructor() {
            super();
            this.BookLoan = require("../../book/models/bookloan.model");
            this.BookLoanResources = require("../../book/resources/bookloan.resources");
            this.SharedBookServices = new(require("../../book/services/shared.book.services"))();
            this.SharedCustomerServices = new(require("../../customer/services/shared.customer.services"))();
        }
        /**
         * @instanceAlreadyExist
         */
    instanceAlreadyExist = async(payload, session = null) => {
        return await this.SessionManager.executeQueryHookWithSession(this.BookLoan.findOne({
            // your condition
            name: payload.name,
        }), session)
    };
    /**
     * @findOrCreate
     */
    findOrCreate = async(payload, profile, session = null) => {
        const bookloanExist = await this.instanceAlreadyExist(payload, session)

        let save
        if (bookloanExist) {
            save = bookloanExist
        } else {
            save = await this.create(payload, profile, session)
        }

        return save
    };
    /**
     * @create
     */
    create = async(payload, profile, session = null) => {
        const options = session ? {
            session
        } : {}

        const schema = {}
        if (this.HelperMethods.issetData(payload.book)) {
            const book = await this.SharedBookServices.findBookById(this.HelperMethods.getValidTrimData(payload.book), session)
            if (!book) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND("this book"));

            if (!book.isAvailable) throw new this.ApiError("this book is not aivailable")
            schema.book = this.HelperMethods.getValidTrimData(payload.book);
        }

        if (this.HelperMethods.issetData(payload.customer)) {
            const customer = await this.SharedCustomerServices.findCustomerById(this.HelperMethods.getValidTrimData(payload.customer), session)
            if (!customer) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND("this customer"));

            schema.customer = this.HelperMethods.getValidTrimData(payload.customer);
        }

        if (this.HelperMethods.issetData(payload.returnDate)) {
            schema.returnDate = this.HelperMethods.getValidTrimData(payload.returnDate);
        }

        schema.admin = profile._id;

        const bookloan = new this.BookLoan(schema);
        const save = await bookloan.save(options);

        await this.SharedBookServices.updateBookStatus(schema.book, false, profile, session)
        return save
    };
    /**
     * @update
     */
    update = async(query, payload, profile, session = null) => {
        const options = session ? {
            session
        } : {
            new: true
        };

        const bookloan = await this.SessionManager.executeQueryHookWithSession(this.BookLoan.findOne(query), session);

        if (!bookloan) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this bookloan'))

        const schema = {
            returnDate: this.HelperMethods.getValidTrimData(payload.returnDate)
        }




        schema.admin = profile._id;

        await this.SharedBookServices.updateBookStatus(bookloan.book, true, profile, session)
        const data = await this.BookLoan.findOneAndUpdate({
                _id: bookloan._id
            },
            schema, options
        );







        return data
    };
    /**
     * @delete
     */
    delete = async(query, profile, session = null) => {
        const bookloan = await this.SessionManager.executeQueryHookWithSession(this.BookLoan.findOne(query), session);
        if (!bookloan) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this bookloan'))

        await bookloan.softDelete(profile._id, session);

        return bookloan
    };
    /**
     * @findById
     */
    findById = async(id, session = null) => {
        const bookloan = await this.SessionManager.executeQueryHookWithSession(this.BookLoan.findOne({
            _id: id
        }), session)

        if (!bookloan) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this bookloan'))

        return await this.BookLoanResources.ref(bookloan)
    };
    /**
     * @getList
     */
    getList = async(querySchema, match = {
        matchAdmin: {},
        matchBook: {},
        matchCustomer: {}
    }, session = null) => {
        const {
            matchAdmin,
            matchBook,
            matchCustomer,
        } = match
        const data = []
        const bookloanFindData = await this.SessionManager.executeQueryHookWithSession(this.BookLoan.find(querySchema).populate({
            path: "admin",
            match: matchAdmin
        }).populate({
            path: "book",
            match: matchBook
        }).populate({
            path: "customer",
            match: matchCustomer
        }), session)

        for (const item of bookloanFindData) {
            if (item
                //&&item.admin
                //&&item.book
                //&&item.customer
            ) {
                data.push(await this.BookLoanResources.collection(item))
            }
        }

        return data
    };
    /**
     * @findOne
     */
    findOne = async(querySchema, session = null) => {
        let data = null

        const bookloanFindOneData = await this.SessionManager.executeQueryHookWithSession(this.BookLoan.findOne(querySchema).populate({
            path: "admin",
        }).populate({
            path: "book",
        }).populate({
            path: "customer",
        }), session)

        if (bookloanFindOneData) {
            data = await this.BookLoanResources.collection(bookloanFindOneData)
        }

        return data
    };
    /**
     * @getPaginatedList
     */
    getPaginatedList = async(inputPipeline, options) => {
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

            {
                $lookup: {
                    from: "books",
                    localField: "book",
                    foreignField: "_id",
                    as: "book"
                }
            },

            {
                $addFields: {
                    book: {
                        $ifNull: [{
                            $arrayElemAt: ['$book', 0]
                        }, null]
                    }
                }
            },
            {
                $unwind: {
                    path: '$book',
                    preserveNullAndEmptyArrays: true
                }
            },

            {
                $lookup: {
                    from: "customers",
                    localField: "customer",
                    foreignField: "_id",
                    as: "customer"
                }
            },

            {
                $addFields: {
                    customer: {
                        $ifNull: [{
                            $arrayElemAt: ['$customer', 0]
                        }, null]
                    }
                }
            },
            {
                $unwind: {
                    path: '$customer',
                    preserveNullAndEmptyArrays: true
                }
            },

        ];
        const paginationResponse = await this.getPaginateAggregateDataService({
            Model: this.BookLoan,
            perPage: perPage,
            page: page,
            query: query,
            route: route,
            pipeline: servicePipeline.concat(inputPipeline),
            countDocumentSchema: countDocumentSchema

        })

        const response = paginationResponse.data

        const data = await Promise.all(
            response.map(item => this.BookLoanResources.collection(item))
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