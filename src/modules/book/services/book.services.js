/**
 * @BookServices
 */

const CoreServices = require("../../../shared/services/core.services")
module.exports = class BookServices extends CoreServices {

    constructor() {
            super();
            this.Book = require("../../book/models/book.model");
            this.BookResources = require("../../book/resources/book.resources");
        }
        /**
         * @instanceAlreadyExist
         */
    instanceAlreadyExist = async(payload, session = null) => {
        return await this.SessionManager.executeQueryHookWithSession(this.Book.findOne({
            // your condition
            name: payload.name,
        }), session)
    };
    /**
     * @findOrCreate
     */
    findOrCreate = async(payload, profile, session = null) => {
        const bookExist = await this.instanceAlreadyExist(payload, session)

        let save
        if (bookExist) {
            save = bookExist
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
        if (this.HelperMethods.issetData(payload.name)) {
            schema.name = this.HelperMethods.getValidTrimData(payload.name);
        }
        if (this.HelperMethods.issetData(payload.author)) {
            schema.author = this.HelperMethods.getValidTrimData(payload.author);
        }
        if (this.HelperMethods.issetData(payload.isbn)) {
            const isbnExistForBook = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne({
                isbn: payload.isbn
            }), session)
            if (isbnExistForBook) throw new this.ApiError("this isbn already exists")


            schema.isbn = this.HelperMethods.getValidTrimData(payload.isbn);


        }
        if (this.HelperMethods.issetData(payload.summary)) {
            schema.summary = this.HelperMethods.getValidTrimData(payload.summary);
        }
        if (this.HelperMethods.issetData(payload.publicationDate)) {
            schema.publicationDate = this.HelperMethods.getValidTrimData(payload.publicationDate);
        }
        if (this.HelperMethods.issetData(payload.publishingHouse)) {
            schema.publishingHouse = this.HelperMethods.getValidTrimData(payload.publishingHouse);
        }

        schema.createdBy = profile._id;
        schema.updatedBy = profile._id;

        const book = new this.Book(schema);
        const save = await book.save(options);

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

        const book = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne(query), session);

        if (!book) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'))

        const schema = {}
        if (this.HelperMethods.issetData(payload.name)) {
            schema.name = this.HelperMethods.getValidTrimData(payload.name);
        }
        if (this.HelperMethods.issetData(payload.author)) {
            schema.author = this.HelperMethods.getValidTrimData(payload.author);
        }
        if (this.HelperMethods.issetData(payload.isbn)) {
            const isbnExistForBook = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne({
                _id: {
                    $ne: book._id
                },
                isbn: payload.isbn
            }), session)
            if (isbnExistForBook) throw new this.ApiError("this isbn already exists")


            schema.isbn = this.HelperMethods.getValidTrimData(payload.isbn);


        }
        if (this.HelperMethods.issetData(payload.summary)) {
            schema.summary = this.HelperMethods.getValidTrimData(payload.summary);
        }
        if (this.HelperMethods.issetData(payload.publicationDate)) {
            schema.publicationDate = this.HelperMethods.getValidTrimData(payload.publicationDate);
        }
        if (this.HelperMethods.issetData(payload.publishingHouse)) {
            schema.publishingHouse = this.HelperMethods.getValidTrimData(payload.publishingHouse);
        }

        schema.updatedBy = profile._id;

        const data = await this.Book.findOneAndUpdate({
                _id: book._id
            },
            schema, options
        );





        return data
    };
    /**
     * @updateBookStatus
     */
    updateBookStatus = async(id, isAvailable, profile, session = null) => {
        const options = session ? {
            session
        } : {
            new: true
        };

        const book = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne({
            _id: id
        }), session);

        if (!book) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'))

        const schema = {
            isAvailable: isAvailable
        }


        schema.updatedBy = profile._id;

        const data = await this.Book.findOneAndUpdate({
                _id: book._id
            },
            schema, options
        );


        return data
    };
    /**
     * @delete
     */
    delete = async(query, profile, session = null) => {
        const book = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne(query), session);
        if (!book) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'))

        await book.softDelete(profile._id, session);

        return book
    };
    /**
     * @findById
     */
    findById = async(id, session = null) => {
        const book = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne({
            _id: id
        }), session)

        if (!book) throw new this.NotFoundError(this.ERROR_MESSAGES.CAN_NOT_FIND('this book'))

        return await this.BookResources.ref(book)
    };
    /**
     * @getList
     */
    getList = async(querySchema, match = {
        matchCreatedBy: {},
        matchUpdatedBy: {},
        matchDeletedBy: {}
    }, session = null) => {
        const {
            matchCreatedBy,
            matchUpdatedBy,
            matchDeletedBy,
        } = match
        const data = []
        const bookFindData = await this.SessionManager.executeQueryHookWithSession(this.Book.find(querySchema).populate({
            path: "createdBy",
            match: matchCreatedBy
        }).populate({
            path: "updatedBy",
            match: matchUpdatedBy
        }).populate({
            path: "deletedBy",
            match: matchDeletedBy
        }), session)

        for (const item of bookFindData) {
            if (item
                //&&item.createdBy
                //&&item.updatedBy
                //&&item.deletedBy
            ) {
                data.push(await this.BookResources.collection(item))
            }
        }

        return data
    };
    /**
     * @findOne
     */
    findOne = async(querySchema, session = null) => {
        let data = null

        const bookFindOneData = await this.SessionManager.executeQueryHookWithSession(this.Book.findOne(querySchema).populate({
            path: "createdBy",
        }).populate({
            path: "updatedBy",
        }).populate({
            path: "deletedBy",
        }), session)

        if (bookFindOneData) {
            data = await this.BookResources.collection(bookFindOneData)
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
                    localField: "createdBy",
                    foreignField: "_id",
                    as: "createdBy"
                }
            },

            {
                $addFields: {
                    createdBy: {
                        $ifNull: [{
                            $arrayElemAt: ['$createdBy', 0]
                        }, null]
                    }
                }
            },
            {
                $unwind: {
                    path: '$createdBy',
                    preserveNullAndEmptyArrays: true
                }
            },

            {
                $lookup: {
                    from: "admins",
                    localField: "updatedBy",
                    foreignField: "_id",
                    as: "updatedBy"
                }
            },

            {
                $addFields: {
                    updatedBy: {
                        $ifNull: [{
                            $arrayElemAt: ['$updatedBy', 0]
                        }, null]
                    }
                }
            },
            {
                $unwind: {
                    path: '$updatedBy',
                    preserveNullAndEmptyArrays: true
                }
            },

            {
                $lookup: {
                    from: "admins",
                    localField: "deletedBy",
                    foreignField: "_id",
                    as: "deletedBy"
                }
            },

            {
                $addFields: {
                    deletedBy: {
                        $ifNull: [{
                            $arrayElemAt: ['$deletedBy', 0]
                        }, null]
                    }
                }
            },
            {
                $unwind: {
                    path: '$deletedBy',
                    preserveNullAndEmptyArrays: true
                }
            },

        ];
        const paginationResponse = await this.getPaginateAggregateDataService({
            Model: this.Book,
            perPage: perPage,
            page: page,
            query: query,
            route: route,
            pipeline: servicePipeline.concat(inputPipeline),
            countDocumentSchema: countDocumentSchema

        })

        const response = paginationResponse.data

        const data = await Promise.all(
            response.map(item => this.BookResources.collection(item))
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