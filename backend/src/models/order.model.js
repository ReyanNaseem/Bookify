import mongoose, {Schema} from "mongoose";

const orderSchema = new Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "User",
    },
    book: {
        type: mongoose.Types.ObjectId,
        ref: "Books",
    },
    status: {
        type: String,
        default: "Order Placed",
        enum: ["Order Placed", "Out dor delivery", "Delivered", "canceled"],
    },
    
},{timestamps:true});


export const Order = mongoose.model('Order', orderSchema);