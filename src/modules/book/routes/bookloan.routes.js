/**
 * @BookLoanRoutes 
 */


const ParentRoute = require("../../../routes/route.parent")

const SwaggerRouteBuilder = require("../../../shared/lib/swagger/SwaggerRouteBuilder")
module.exports = class BookLoanRoutes extends ParentRoute {

  constructor() {
    super()

    // AdminAuthMiddlewares Middleware initialization 
    const adminauthmiddlewares = new(require("../../admin/middlewares/auth.admin.middlewares"))();

    // Controller initialization 
    const bookloancontroller = new(require("../../book/controllers/bookloan.controllers"))();

    // Initialize the express router
    const router = this.express.Router();

    /**
     * @swagger
     * tags:
     *   name: BookLoan
     *   description: BookLoan management 
     */
    const swaggerBuilder = new SwaggerRouteBuilder('BookLoan');

    // Route: Create BookLoan
    swaggerBuilder.addRoute('/api/v1/bookloan', 'post', 'Create a new bookloan', ['BookLoan'])
      .addRequestBody('#/components/schemas/CreateBookLoanPayload', 'Create BookLoan')
      .addResponse(201, 'Created successfully', '#/components/schemas/CreateBookLoanResponse')
      .addResponse(400, 'Bad request');

    router.route("/").post(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookloancontroller.create));

    // Route: Get List of BookLoan
    swaggerBuilder.addRoute('/api/v1/bookloan', 'get', 'Get list of bookloan', ['BookLoan'])
      .addQueryParam('perPage', 'string', 'the perPage of bookloan', false)
      .addQueryParam('page', 'string', 'the page of bookloan', false)
      .addQueryParam('admin', 'string', 'the admin of bookloan', false)
      .addQueryParam('book', 'string', 'the book of bookloan', false)
      .addQueryParam('customer', 'string', 'the customer of bookloan', false)
      .addQueryParam('returnDateStart', 'string', 'the returnDateStart of bookloan', false)
      .addQueryParam('returnDateEnd', 'string', 'the returnDateEnd of bookloan', false)
      .addResponse(200, 'A list of bookloan', '#/components/schemas/BookLoanPaginationResponse');

    router.route("/").get(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookloancontroller.findAll));

    // Route: Update BookLoan
    swaggerBuilder.addRoute('/api/v1/bookloan/{id}', 'put', 'Update a bookloan by ID', ['BookLoan'])
      .addPathParam('id', 'string', 'bookloan id', true)
      .addRequestBody('#/components/schemas/UpdateBookLoanPayload', 'Update BookLoan')
      .addResponse(200, 'Updated successfully', '#/components/schemas/UpdateBookLoanResponse');

    router.route("/:id").put(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookloancontroller.update));

    // Route: Delete BookLoan by ID
    swaggerBuilder.addRoute('/api/v1/bookloan/{id}', 'delete', 'Delete a bookloan by ID', ['BookLoan'])
      .addPathParam('id', 'string', 'bookloan id', true)
      .addResponse(200, 'Deleted successfully', '#/components/schemas/DeleteBookLoanResponse');

    router.route("/:id").delete(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookloancontroller.delete));

    // Route: Get BookLoan by ID
    swaggerBuilder.addRoute('/api/v1/bookloan/{id}', 'get', 'Get one bookloan by ID', ['BookLoan'])
      .addPathParam('id', 'string', 'bookloan id', true)
      .addResponse(200, 'One BookLoan', '#/components/schemas/FindBookLoanResponse');

    router.route("/:id").get(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(bookloancontroller.findOne));


    // Save Swagger routes to module spec folder
    swaggerBuilder.saveToModuleSpecFolder('book', 'crud.bookloan')


    return router
  }
}