const dialogflow = require('./dialogflow');
const vertex = require('./vertex');
const sms = require('./sms');

module.exports = async (req, res) => {
  const userSpeech = req.body.speech;
  const phone = req.body.phone;

  const intentData = await dialogflow.detectIntent(userSpeech);
  const aiReply = await vertex.getAdvice(intentData);

  await sms.sendSMS(phone, aiReply);

  res.json({ reply: aiReply });
};
