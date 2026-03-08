import { Books } from "../models/book.model.js";
import { User } from "../models/user.model.js";

const addBook = async(req, res)=>{
    try {
        const {id} = req.headers;
        const user = await User.findById(id);
        console.log(user);
        if(user.role !== 'admin'){
            return res.status(401).json({
                message: 'Yoku are not having access to perform admin work'
            })
        }
        const book = new Books( {
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        })

        await book.save();
        
        return res.status(200).json({
            message: 'Book added successfully',
            data: book
        })

    } catch (error) {
      return res.status(500).json({
        message: "An error occur while creating book",
        error: error.message,
      });
    }
}

const updateBook = async(req, res)=>{
    try {

        const { bookid } = req.headers;
        await Books.findByIdAndUpdate(bookid, {
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        })
        return res.status(200).json({
            message: 'Book updated successfully'
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while updating book',
            error: error.message
        })

    }
}

const deleteBook = async(req, res)=>{
    try {
        const {bookid} = req.headers;
        await Books.findByIdAndDelete(bookid);
        return res.status(200).json({
            message: 'Book deleted successfully',
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while deleting book',
            error: error.message
        })

    }
}

const getAllBook = async(req, res)=>{
    try {

        const books = await Books.find().sort({createdAt: -1});

        return res.status(200).json({
            status: 'Success',
            data: books
        })
        
    } catch (error) {

        return res.status(500).json({
            message: 'An error occur while retrieving books',
            error: error.message
        })
        
    }
}

const getRecentBooks = async(req, res)=>{
    try {
        const books = await Books.find().sort({createdAt: -1}).limit(4);

        return res.status(200).json({
            status: 'Success',
            data: books
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while getting recent books',
            error: error.message
        })

    }
}

const getBook = async(req, res)=>{
    try {
        const {id} = req.params;
        const book = await Books.findById(id);

        return res.status(200).json({
            message: 'success',
            data: book
        })

    } catch (error) {
        
        return res.status(500).json({
            message: 'An error occur while getting the book',
            error: error.message
        })

    }
}

export{
    addBook,
    updateBook,
    deleteBook,
    getAllBook,
    getRecentBooks,
    getBook
}