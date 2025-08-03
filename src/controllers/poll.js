const Poll = require("../models/pollModel");

exports.createPoll = async (pollData) => {
  try {
    const newPoll = new Poll(pollData);
    await newPoll.save();
    return newPoll;
  } catch (error) {
    console.error("Error creating poll:", error);
    return null;
  }
};

exports.voteOnOption = async (pollId, optionText) => {
  try {
    await Poll.findOneAndUpdate(
      { _id: pollId, "options.text": optionText },
      { $inc: { "options.$.votes": 1 } },
      { new: true }
    );
  } catch (error) {
    console.error("Error registering vote:", error);
  }
};

exports.getPolls = async (req, res) => {
  try {
    const { teacherUsername } = req.params;
    const polls = await Poll.find({ teacherUsername });
    res.status(200).json({
      data: polls,
    });
  } catch (error) {
    console.error("Error fetching polls:", error);
    res.status(500).json({
      status: "error",
      message: "An error occurred while fetching polls.",
    });
  }
};