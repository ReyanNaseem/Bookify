import { Router } from "express";
import { registerUser, loginUser, getUser, updateAddress } from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { addBook, deleteBook, getAllBook, getBook, getRecentBooks, updateBook } from "../controllers/book.controller.js";
import { addBookToFav, getFavBooks, removeBook } from "../controllers/favourite.controller.js";
import { addToCart, getCart, removeFromCart } from "../controllers/cart.controller.js";
import { getAllOrders, getOrderHistory, placeOrder, updateOrderStatus } from "../controllers/order.controller.js";

const router = Router();

// user routes
router.route('/register').post(registerUser);
router.route('/login').post(loginUser);
router.route('/getUser').post(authMiddleware, getUser);
router.route('/updateAddress/:id').put(authMiddleware, updateAddress);

// admin and public routes for books
router.route('/addBook').post(authMiddleware, addBook);
router.route('/updateBook').put(authMiddleware, updateBook);
router.route('/deleteBook').delete(authMiddleware, deleteBook);
router.route('/getAllBook').get(getAllBook);
router.route('/getRecentBooks').get(getRecentBooks);
router.route('/getBook/:id').get(getBook);

// favourites routes
router.route('/addBookToFav').post(authMiddleware, addBookToFav);
router.route('/removeBookFromFav').put(authMiddleware, removeBook);
router.route('/getFavBooks').get(authMiddleware, getFavBooks);

// cart routes
router.route('/addToCart').put(authMiddleware, addToCart);
router.route('/removeFromCart/:bookid').put(authMiddleware, removeFromCart);
router.route('/getCart').get(authMiddleware, getCart);

// order routes
router.route('/placeOrder').post(authMiddleware, placeOrder);
router.route('/getOrderHistory').get(authMiddleware, getOrderHistory);
router.route('/getAllOrders').get(authMiddleware, getAllOrders);
router.route('/updateOrderStatus/:id').put(authMiddleware, updateOrderStatus);

export default router;