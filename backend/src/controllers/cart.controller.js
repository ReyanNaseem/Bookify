import { Books } from "../models/book.model.js";
import { User } from "../models/user.model.js";

// add to cart
const addToCart = async(req, res)=>{
    try {
        const {bookid, id} = req.headers;
        const userData = await User.findById(id);
        const isBookInCart = userData.cart.includes(bookid);

        if(isBookInCart){
            return res.status(400).json({
                message: 'Book is already in cart'
            })
        }
        await User.findByIdAndUpdate(id, {
            $push: {cart: bookid}
        })

        return res.status(200).json({
            status: 'Success',
            message: 'Book added to cart successfully',
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while adding book to cart',
            error: error.message
        })

    }
}

// delete book from cart
const removeFromCart = async(req, res)=>{
    try {
        const {bookid} = req.params;
        const {id} = req.headers;
        await User.findByIdAndUpdate(id, {
            $pull: {cart: bookid}
        })
        
        return res.status(200).json({
            status: 'Success',
            message: 'Book removed from cart successfully'
        })
    } catch (error) {
        return res.status(500).json({
            message: 'An error occur while removing book from cart',
            error: error.message
        })
    }
}

// get cart of a particular user
const getCart = async(req, res)=>{
    try {
        const {id} = req.headers;
        const userData = await User.findById(id).populate('cart');
        const cart = userData.cart.reverse();
        return res.status(200).json({
            status: 'Success',
            data: cart
        })
    } catch (error) {
        return res.status(500).json({
            message: 'An error occur while fetching cart',
            error: error.message
        })
    }
}

export{
    addToCart,
    removeFromCart,
    getCart
}