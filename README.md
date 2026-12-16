# JWT
A simple js algorithm for using JWT

## Quick Start Code

To import the functions using CommonJS:
``` javascript
JWT = require("@wizardstone/jwt");
let user = {
    name: "Test"
}

let token = JWT.sign(user, "password123")
let NotTampered = JWT.verify(token, "password123")

console.log(NotTampered)
```
