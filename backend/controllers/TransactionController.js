import Transaction from "../models/TransactionModel.js";

const TransactionController = {
  postTransactionData: async (req, res) => {
    try {
      const { amount, description, date } = req.body;
      const transaction = new Transaction({
        amount,
        description,
        user_id: req.user._id,
        date,
      });
      await transaction.save();
      return res.status(201).send("Transaction Data Added Successfully!");
    } catch (err) {
      return res
        .status(500)
        .send(
          "Error occurred while adding a new Transaction! Please try again later."
        );
    }
  },

  getTransactionData: async (req, res) => {
    try {
      const transactionData = await Transaction.find({
        user_id: req.user._id,
      }).sort({
        createdAt: -1,
      });

      // Monthly totals for the current year only, so the same month of
      // different years (for example January 2025 and January 2026) isn't merged
      const currentYear = new Date().getFullYear();
      const monthlyExpense = await Transaction.aggregate([
        {
          $match: {
            user_id: req.user._id,
            date: {
              $gte: new Date(`${currentYear}-01-01T00:00:00.000Z`),
              $lt: new Date(`${currentYear + 1}-01-01T00:00:00.000Z`),
            },
          },
        },
        {
          $group: {
            _id: { $month: "$date" },
            transactions: {
              $push: {
                amount: "$amount",
                description: "$description",
                date: "$date",
              },
            },
            totalExpenses: { $sum: "$amount" },
          },
        },
        { $sort: { _id: 1 } },
      ]);

      return res.status(200).json({
        data: transactionData,
        monthlyExpense: monthlyExpense,
      });
    } catch (err) {
      return res.status(500).json({
        message: "Get Transaction Data Error",
        error: err.message,
      });
    }
  },

  deleteSingleTransaction: async (req, res) => {
    try {
      // Only delete the transaction if it belongs to the logged-in user
      const deleted = await Transaction.findOneAndDelete({
        _id: req.params.id,
        user_id: req.user._id,
      });

      if (!deleted) {
        return res.status(404).json({ message: "Transaction not found!" });
      }

      return res.status(200).json({
        message: "Single Transaction Deleted Successfully!",
      });
    } catch (err) {
      return res.status(500).json({
        message: "Delete Single Transaction Error",
        error: err.message,
      });
    }
  },

  updateSingleTransaction: async (req, res) => {
    try {
      // Only allow editing these fields, so user_id can't be changed
      const { amount, description, date } = req.body;

      // Only update the transaction if it belongs to the logged-in user
      const updated = await Transaction.findOneAndUpdate(
        { _id: req.params.id, user_id: req.user._id },
        { $set: { amount, description, date } },
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: "Transaction not found!" });
      }

      return res.status(200).send("Single Transaction Updated Successfully!");
    } catch (err) {
      return res.status(500).json({
        message: "Update Single Transaction Error",
        error: err.message,
      });
    }
  },
};

export default TransactionController;
