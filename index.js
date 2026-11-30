const coder = require('./scr/code.js');
const signature = require('./scr/signature.js');

// Module Export/Import Functions

/**
 * Signs the provided JSON data with the given key.
 * @param {JSON} JsonData User data in JSON format
 * @param {string} key Encryption Key used to sgin JWT.
 * @returns the data to send to the client for use in authentication.
 */

const sign = (JsonData, key) => {
    let signedData = signature.generateSecret(coder.JsonToText(JsonData), key);
    return coder.ArrayDot([coder.encode(coder.JsonToText(JsonData)), coder.encode(signedData)])
}

/**
 * Verification function to check the validity of a JWT
 * @param {string} Payload JWT the client inserts
 * @param {*} key The encryption key used to verify hashed JWT. (Same key as teh one used to sign them)
 * @returns True if the JWT has not been tampered with, false if it has been modified.
 */

const verify = (Payload, key) =>{
    let array = coder.DotToArray(Payload);
    
    array = coder.DecodeInArrayForm(array);
    return signature.verify(array, key);
}

module.exports = {
    sign,
    verify,
}