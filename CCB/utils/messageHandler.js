const messageHandler = async (res, status, messsage, payload)=>{
/***jaybee***/
// key was "messsage" (typo), frontend reads res.data.message
return res.status(status).json({message : messsage, payload : payload})
}
module.exports = {messageHandler}
