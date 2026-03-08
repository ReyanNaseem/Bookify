import { Books } from "../models/book.model.js";
import { User } from "../models/user.model.js";

// add book to favourites
const addBookToFav = async(req, res)=>{
    try {
        const {bookid, id} = req.headers;
        const userData = await User.findById(id);
        const isBookFav = userData.favourites.includes(bookid);
        if(isBookFav){
            return res.status(400).json({
                message: 'Book is already in favourites'
            })
        }
        await User.findByIdAndUpdate(id, {
            $push: {favourites: bookid}
        })

        return res.status(200).json({
            message: 'Book added to favourites successfully',
            data: userData
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while adding book to favourites',
            error: error.message
        })

    }
}

// delete book from favourites
const removeBook = async(req, res)=>{
    try {
        const {bookid, id} = req.headers;
        const userData = await User.findById(id);
        const isBookFav = userData.favourites.includes(bookid);
        if(isBookFav){
            await User.findByIdAndUpdate(id, {
                $pull: {favourites: bookid}
            })
        }
        
        return res.status(200).json({
            message: 'Book removed from favourites successfully'
        })
    } catch (error) {
        return res.status(500).json({
            message: 'An error occur while removing book from favourites',
            error: error.message
        })
    }
}

// get favourite books of a particular user
const getFavBooks = async(req, res)=>{
    try {
        const {id} = req.headers;
        const userData = await User.findById(id).populate('favourites');
        const favBooks = userData.favourites;
        return res.status(200).json({
            status: 'Success',
            data: favBooks
        })
    } catch (error) {
        return res.status(500).json({
            message: 'An error occur while fetching favourite books',
            error: error.message
        })
    }
}

export{
    addBookToFav,
    removeBook,
    getFavBooks
}