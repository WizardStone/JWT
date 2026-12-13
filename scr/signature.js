const crypto = require('node:crypto');
const coder = require('./code.js')
// JS doc key deifinitions for base64 etc.
/**
 * @typedef {string} Base64
 */


/**
 * Generates a signature for the given payload using the provided secret key.
 * @param {*} payload The data to be signed using the secret key.
 * @param {*} secretKey The secret key used for signing data using HMAC SHA356 Encryption.
 * @returns The hashed payload using the secret key.
 */

function generateSecret(payload, secretKey){
    if (payload == undefined){
        console.error('ERROR:_No_Payload');
        return 'ERROR:_No_Payload';
    }
    /*if (secretKey == undefined){
        crypto.randomBytes(8);
    }*/
    const signature = crypto.createHmac('sha256', secretKey).update(payload).digest('base64');
    return signature;
}

/**
 * Checks if the payload has been tampered with.
 * @param {String} payload 
 * @param {Base64} signature 
 * @param {String} secretKey 
 * @returns 
 */

const NotTampered = (payload, signature, secretKey) => signature == generateSecret(payload, secretKey);

/**
 * NOTE: the expiry uses 13 digit Unix times (number of milliseconds since epoch)
 * @param {*} payload 
 * @returns whether the token has expired - true if it hasn't expired, false if it has.
 */
const NotExprired = (payload) =>  coder.DotToArray(payload)[1] < Date.now() || coder.DotToArray(payload)[1] == 0;

/**
 * Verifies whether the payload has been tampered with.
 * Done by comparing the provided signature with a newly generated signature using the same secret key.
 * @param {Array} array An array containing the payload and its corresponding signature for verification.
 * @param {String} secretKey The secret key used for signing data using HMAC SHA356 Encryption.
 * @returns {Boolean} Returns true if the payload is safe and has not been tampered with, if it has been modified returns false.
 */

function verify(array, secretKey){
    const payload = coder.decode(array[0]);
    const signature = array[1];
    return NotTampered(payload, signature, secretKey) && NotExprired(payload);
}
module.exports = {generateSecret, verify}