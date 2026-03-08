import mongoose, {Schema} from "mongoose";

const userSchema = new Schema({

    username:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password:{
        type: String,
        required: true,
    },
    address:{
        type: String,
        required: true
    },
    avatar:{
        type: String,
        default: 'https://static.vecteezy.com/system/resources/previews/005/544/718/original/profile-icon-design-free-vector.jpg',
    },
    role:{
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },
    favourites: [
        {
            type: mongoose.Types.ObjectId,
            ref: "Books",
        },
    ],
    cart: [
        {
            type: mongoose.Types.ObjectId,
            ref: "Books",
        },
    ],
    orders: [
        {
            type: mongoose.Types.ObjectId,
            ref: "Order",
        },
    ],

},{timestamps:true});


export const User = mongoose.model('User', userSchema);