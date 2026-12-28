import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { ROLES, USER_STATUS } from "../constants/roles.js";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        collegeId: { type: String, required: true, unique: true, uppercase: true, trim: true },
        passwordHash: { type: String, required: true, select: false },
        role: { type: String, enum: Object.values(ROLES), default: ROLES.STUDENT },
        department: { type: String, required: true, trim: true },
        year: { type: Number, min: 1, max: 6 },
        section: { type: String, trim: true },
        phone: { type: String, trim: true },
        avatar: { type: String },
        status: { type: String, enum: Object.values(USER_STATUS), default: USER_STATUS.PENDING },
        emailVerified: { type: Boolean, default: false },
        lastLoginAt: { type: Date },
    },
    { timestamps: true }
);

userSchema.index({ role: 1, department: 1 });

userSchema.statics.hashPassword = function (plain) {
    return bcrypt.hash(plain, 12);
};

// Login ke time query mein .select("+passwordHash") lagana padega
userSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.passwordHash);
};

userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
    },
});

export default mongoose.model("User", userSchema);