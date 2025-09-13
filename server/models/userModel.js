//userModel.js	Defines schema and DB logic (e.g., hashing, lookup)


const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
}, 
{ timestamps: true }); // ✅ Corrected key

// 🔒 Static signup function
userSchema.statics.signup = async function (email, password)  {
    const exists = await this.findOne({ email }); // ✅ Correct scope
    if (exists) {
        throw Error("Email already exists!");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await this.create({ email, password: hash });
    return user;
};

//static login function

userSchema.statics.login = async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) {
        throw Error("Email doesn't exists!");
    }
    const match = await bcrypt.compare(password, user.password)
    if (!match) {
        throw Error("incorrect password")
    }

    return user;
}

const User = mongoose.model("User", userSchema);
module.exports = User;
