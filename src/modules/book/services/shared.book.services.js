module.exports = class SharedBookServices {

  constructor() {

  }
  /**
   * @createBook
   */
  createBook = async (payload, profile, session = null) => {
    const BookServices = new(require("./book.services"))();
    return await BookServices.create(payload, profile, session);
  };
  /**
   * @updateBook
   */
  updateBook = async (query, payload, profile, session = null) => {
    const BookServices = new(require("./book.services"))();
    return await BookServices.update(query, payload, profile, session);
  };
  /**
   * @deleteBook
   */
  deleteBook = async (query, profile, session = null) => {
    const BookServices = new(require("./book.services"))();
    return await BookServices.delete(query, profile, session);
  };
  /**
   * @findBookById
   */
  findBookById = async (id, session = null) => {
    const BookServices = new(require("./book.services"))();
    return await BookServices.findById(id, session);
  };
  /**
   * @getBookList
   */
  getBookList = async (querySchema, match = {
    matchCreatedBy: {},
    matchUpdatedBy: {},
    matchDeletedBy: {}
  }, session = null) => {
    const BookServices = new(require("./book.services"))();
    return await BookServices.getList(querySchema, match, session);
  };
  /**
   * @createBookLoan
   */
  createBookLoan = async (payload, profile, session = null) => {
    const BookLoanServices = new(require("./bookloan.services"))();
    return await BookLoanServices.create(payload, profile, session);
  };
  /**
   * @updateBookLoan
   */
  updateBookLoan = async (query, payload, profile, session = null) => {
    const BookLoanServices = new(require("./bookloan.services"))();
    return await BookLoanServices.update(query, payload, profile, session);
  };
  /**
   * @deleteBookLoan
   */
  deleteBookLoan = async (query, profile, session = null) => {
    const BookLoanServices = new(require("./bookloan.services"))();
    return await BookLoanServices.delete(query, profile, session);
  };
  /**
   * @findBookLoanById
   */
  findBookLoanById = async (id, session = null) => {
    const BookLoanServices = new(require("./bookloan.services"))();
    return await BookLoanServices.findById(id, session);
  };
  /**
   * @getBookLoanList
   */
  getBookLoanList = async (querySchema, match = {
    matchAdmin: {},
    matchBook: {},
    matchCustomer: {}
  }, session = null) => {
    const BookLoanServices = new(require("./bookloan.services"))();
    return await BookLoanServices.getList(querySchema, match, session);
  };

}