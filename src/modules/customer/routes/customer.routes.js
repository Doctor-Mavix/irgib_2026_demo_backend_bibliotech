/**
 * @CustomerRoutes 
 */


const ParentRoute = require("../../../routes/route.parent")

const SwaggerRouteBuilder = require("../../../shared/lib/swagger/SwaggerRouteBuilder")
module.exports = class CustomerRoutes extends ParentRoute {

  constructor() {
    super()

    // AdminAuthMiddlewares Middleware initialization 
    const adminauthmiddlewares = new(require("../../admin/middlewares/auth.admin.middlewares"))();

    // Controller initialization 
    const customercontroller = new(require("../../customer/controllers/customer.controllers"))();

    // Initialize the express router
    const router = this.express.Router();

    /**
     * @swagger
     * tags:
     *   name: Customer
     *   description: Customer management 
     */
    const swaggerBuilder = new SwaggerRouteBuilder('Customer');

    // Route: Create Customer
    swaggerBuilder.addRoute('/api/v1/customer', 'post', 'Create a new customer', ['Customer'])
      .addFormField('fullName', 'string', 'the fullName of customer', false)
      .addFormField('phoneNumber', 'string', 'the phoneNumber of customer', false)
      .addFileUpload('signature', 'signatureto upload', true)
      .addResponse(201, 'Created successfully', '#/components/schemas/CreateCustomerResponse')
      .addResponse(400, 'Bad request');

    router.route("/").post(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.upload.defaultUpload(process.env.DEFAULT_UPLOAD || './public/uploads/default/' + 'signature', "-signature-").single("signature"),
      this.use(customercontroller.create));

    // Route: Get List of Customer
    swaggerBuilder.addRoute('/api/v1/customer', 'get', 'Get list of customer', ['Customer'])
      .addQueryParam('perPage', 'string', 'the perPage of customer', false)
      .addQueryParam('page', 'string', 'the page of customer', false)
      .addQueryParam('admin', 'string', 'the admin of customer', false)
      .addQueryParam('fullName', 'string', 'the fullName of customer', false)
      .addQueryParam('phoneNumber', 'string', 'the phoneNumber of customer', false)
      .addResponse(200, 'A list of customer', '#/components/schemas/CustomerPaginationResponse');

    router.route("/").get(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(customercontroller.findAll));

    // Route: Update Customer
    swaggerBuilder.addRoute('/api/v1/customer/{id}', 'put', 'Update a customer by ID', ['Customer'])
      .addPathParam('id', 'string', 'customer id', true)
      .addFormField('fullName', 'string', 'the fullName of customer', false)
      .addFormField('phoneNumber', 'string', 'the phoneNumber of customer', false)
      .addFileUpload('signature', 'signatureto upload', true)
      .addResponse(200, 'Updated successfully', '#/components/schemas/UpdateCustomerResponse');

    router.route("/:id").put(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.upload.defaultUpload(process.env.DEFAULT_UPLOAD || './public/uploads/default/' + 'signature', "-signature-").single("signature"),
      this.use(customercontroller.update));

    // Route: Delete Customer by ID
    swaggerBuilder.addRoute('/api/v1/customer/{id}', 'delete', 'Delete a customer by ID', ['Customer'])
      .addPathParam('id', 'string', 'customer id', true)
      .addResponse(200, 'Deleted successfully', '#/components/schemas/DeleteCustomerResponse');

    router.route("/:id").delete(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(customercontroller.delete));

    // Route: Get Customer by ID
    swaggerBuilder.addRoute('/api/v1/customer/{id}', 'get', 'Get one customer by ID', ['Customer'])
      .addPathParam('id', 'string', 'customer id', true)
      .addResponse(200, 'One Customer', '#/components/schemas/FindCustomerResponse');

    router.route("/:id").get(
      adminauthmiddlewares.authorizeAdmin('*'),
      this.use(customercontroller.findOne));


    // Save Swagger routes to module spec folder
    swaggerBuilder.saveToModuleSpecFolder('customer', 'crud.customer')


    return router
  }
}