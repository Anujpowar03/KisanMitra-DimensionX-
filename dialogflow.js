const { SessionsClient } = require('@google-cloud/dialogflow-cx');
const client = new SessionsClient();

exports.detectIntent = async (text) => {
  return {
    crop: "wheat",
    problem: "yellow leaves",
    language: "hi"
  };
};
