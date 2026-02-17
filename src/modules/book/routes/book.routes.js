/**
 * @BookRoutes 
 */


const ParentRoute = require("../../../routes/route.parent")

const SwaggerRouteBuilder = require("../../../shared/lib/swagger/SwaggerRouteBuilder")
module.exports = class BookRoutes extends ParentRoute {

  constructor() {
    super()

    // AdminAuthMiddlewares Middleware initialization 
    const adminauthmiddlewares = new(require("../../admin/middlewares/auth.admin.middlewares"))();

    // Controller initialization 
    const bookcontroller = new(require("../../book/controllers/book.controllers"))();

    // Initialize the express router
    const router = this.express.Router();

    /**
     * @swagger
     * tags:
     *   name: Book
     *   description: Book management 
     */
    const swaggerBuilder = new SwaggerRouteBuilder('Book');

    // Route: Create Book
    swaggerBuilder.addRoute('/api/v1/book', 'post', 'Create a new book', ['Book'])
      .addRequestBody('#/components/schemas/CreateBookPayload', 'Create Book')
      .addResponse(201, 'Created successfully', '#/components/schemas/CreateBookResponse')
      .addResponse(400, 'Bad request');

    router.route("/").post(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookcontroller.create));

    // Route: Get List of Book
    swaggerBuilder.addRoute('/api/v1/book', 'get', 'Get list of book', ['Book'])
      .addQueryParam('perPage', 'string', 'the perPage of book', false)
      .addQueryParam('page', 'string', 'the page of book', false)
      .addQueryParam('createdBy', 'string', 'the createdBy of book', false)
      .addQueryParam('updatedBy', 'string', 'the updatedBy of book', false)
      .addQueryParam('deletedBy', 'string', 'the deletedBy of book', false)
      .addQueryParam('name', 'string', 'the name of book', false)
      .addQueryParam('author', 'string', 'the author of book', false)
      .addQueryParam('isbn', 'number', 'the isbn of book', false)
      .addQueryParam('isbnLessThan', 'number', 'the isbnLessThan of book', false)
      .addQueryParam('isbnLessThanOrEqualTo', 'number', 'the isbnLessThanOrEqualTo of book', false)
      .addQueryParam('isbnGreaterThanOrEqualTo', 'number', 'the isbnGreaterThanOrEqualTo of book', false)
      .addQueryParam('isbnGreaterThan', 'number', 'the isbnGreaterThan of book', false)
      .addQueryParam('summary', 'string', 'the summary of book', false)
      .addQueryParam('publicationDateStart', 'string', 'the publicationDateStart of book', false)
      .addQueryParam('publicationDateEnd', 'string', 'the publicationDateEnd of book', false)
      .addQueryParam('publishingHouse', 'string', 'the publishingHouse of book', false)
      .addResponse(200, 'A list of book', '#/components/schemas/BookPaginationResponse');

    router.route("/").get(
      this.use(bookcontroller.findAll));

    // Route: Update Book
    swaggerBuilder.addRoute('/api/v1/book/{id}', 'put', 'Update a book by ID', ['Book'])
      .addPathParam('id', 'string', 'book id', true)
      .addRequestBody('#/components/schemas/UpdateBookPayload', 'Update Book')
      .addResponse(200, 'Updated successfully', '#/components/schemas/UpdateBookResponse');

    router.route("/:id").put(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookcontroller.update));

    // Route: Delete Book by ID
    swaggerBuilder.addRoute('/api/v1/book/{id}', 'delete', 'Delete a book by ID', ['Book'])
      .addPathParam('id', 'string', 'book id', true)
      .addResponse(200, 'Deleted successfully', '#/components/schemas/DeleteBookResponse');

    router.route("/:id").delete(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookcontroller.delete));

    // Route: Get Book by ID
    swaggerBuilder.addRoute('/api/v1/book/{id}', 'get', 'Get one book by ID', ['Book'])
      .addPathParam('id', 'string', 'book id', true)
      .addResponse(200, 'One Book', '#/components/schemas/FindBookResponse');

    router.route("/:id").get(
      this.use(bookcontroller.findOne));


    // Save Swagger routes to module spec folder
    swaggerBuilder.saveToModuleSpecFolder('book', 'crud.book')


    return router
  }
}