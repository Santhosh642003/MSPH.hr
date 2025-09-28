const mongoose = require('mongoose');

const QuestionnaireResponseSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    answers: Array,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('QuestionnaireResponse', QuestionnaireResponseSchema);
