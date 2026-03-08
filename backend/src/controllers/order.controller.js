import { Books } from "../models/book.model.js";
import { User } from "../models/user.model.js";
import { Order } from "../models/order.model.js";

// place order
const placeOrder = async(req, res)=>{
    try {
        const {id} = req.headers;
        const {order} = req.body;
        for(const orderData of order){
            const newOrder = new Order({
                user: id,
                book: orderData._id,
            });
            // saving order in user model
            const orderDataFromDb = await newOrder.save();
            await User.findByIdAndUpdate(id, {
                $push: {orders: orderDataFromDb._id}
            })
            // clearing cart
            await User.findByIdAndUpdate(id, {
                $pull: {cart: orderData._id}
            });
        }
        return res.status(200).json({
            status: 'Success',
            message: 'Order placed successfully'
        })
    } catch (error) {
        return res.status(500).json({
            status: 'Failed',
            message: 'An error occurred while placing order',
            error: error.message
        })
    }
}

// get order history of a particular user
const getOrderHistory = async(req, res)=>{
    try {
        const {id} = req.headers;
        const userData = await User.findById(id).populate({
            path: 'orders',
            populate: {
                path: 'book'
            }
        });
        const orderData = userData.orders.reverse();

        return res.status(200).json({
            status: 'Success',
            data: orderData
        })
    } catch (error) {
        return res.status(500).json({
            status: 'Failed',
            message: 'An error occurred while fetching order history',
            error: error.message
        })
    }
}

// get all orders --admin
const getAllOrders = async(req, res)=>{
    try {
        const userData = await Order.find()
        .populate({
            path: 'book'
        })
        .populate({
            path: 'user'
        })
        .sort({
            createdAt: -1
        });
        return res.status(200).json({
            status: 'Success',
            data: userData
        })
    } catch (error) {
        return res.status(500).json({
            status: 'Failed',
            message: 'An error occurred while fetching all orders',
            error: error.message
        })
    }
}

// update order status --admin
const updateOrderStatus = async(req, res)=>{
    try {
        const {id} = req.params;
        await Order.findByIdAndUpdate(id, {
            status: req.body.status
        })
        return res.status(200).json({
            status: 'Success',
            message: 'Order status updated successfully'
        })
    }catch (error) {
        return res.status(500).json({
            status: 'Failed',
            message: 'An error occurred while updating order status',
            error: error.message
        })
    }
}

export{
    placeOrder,
    getOrderHistory,
    getAllOrders,
    updateOrderStatus
}