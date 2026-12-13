const coder = require('./scr/code.js');
const signature = require('./scr/signature.js');

// Module Export/Import Functions

/**
 * Signs the provided JSON data with the given key.
 * @param {JSON} JsonData User data in JSON format
 * @param {string} key Encryption Key used to sgin JWT.
 * @param {number} expiry OPTIONAL the expiry in unix time 13 digits (milliseconds). If not used here must be part of the json data. set 0 for no expiry.
 * @returns the data to send to the client for use in authentication.
 */

const sign = (JsonData, key, expiry) => {
    if (JsonData.expiry == null){console.error("must have expiry value. If no expiry use 0 (the epoch)"); return}
    expiry = expiry ?? JsonData.expiry
    let payload = coder.ArrayDot([coder.JsonToText(JsonData), expiry]);
    let signedData = signature.generateSecret(payload, key);
    return coder.ArrayDot([payload, coder.encode(signedData)]);
}

/**
 * Verification function to check the validity of a JWT
 * @param {string} data JWT the client inserts
 * @param {*} key The encryption key used to verify hashed JWT. (Same key as the one used to sign them)
 * @returns True if the JWT has not been tampered with, false if it has been modified.
 */

const verify = (data, key) =>{
    let array = coder.DotToArray(data);
    
    array = coder.DecodeInArrayForm(array);
    return signature.verify(array, key);
}

module.exports = {
    sign,
    verify,
}