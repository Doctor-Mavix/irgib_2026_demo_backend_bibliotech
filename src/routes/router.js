const versionOne = (routeName) => `/api/v1/${routeName}`;
const authRoutes = require('../modules/auth/routes/auth.routes.js');
const adminRoutes = require('../modules/admin/routes/admin.routes.js');
const AdminAuthRoutes = require('../modules/admin/routes/auth.admin.routes.js');
const customerRoutes = require('../modules/customer/routes/customer.routes.js');
const bookRoutes = require('../modules/book/routes/book.routes.js');
const bookloanRoutes = require('../modules/book/routes/bookloan.routes.js');

module.exports = (app) => {
  app.use(versionOne('auth'), new authRoutes());
  app.use(versionOne('admin'), new adminRoutes());
  app.use(versionOne('admin/auth'), new AdminAuthRoutes());
  app.use(versionOne('customer'), new customerRoutes());
  app.use(versionOne('book'), new bookRoutes());
  app.use(versionOne('bookloan'), new bookloanRoutes());
};