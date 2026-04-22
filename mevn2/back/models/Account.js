const mongoose = require('mongoose');

const accountSchema = mongoose.Schema({
    name : {
        type: String,
        required: true
    },
    deposit: {
        type: Number,
        required: true
    },
    cCard : {
        type: String,
        required: true
    },
    notes: {
        type : [String],
        default: []
    }
},{
    timestamps: true,
    toJSON: {
        transform: (doc, ret) => {
            ret.id = ret._id;
            delete ret._id;

            return ret
        }
    }
})

const Account = mongoose.model('Account', accountSchema);

module.exports = Account;
