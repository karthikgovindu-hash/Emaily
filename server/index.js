const express = require('express');
const app = express ();
// The above line of code const app =express() is basically where you are creating an express app using express functions or library, in the first line of code we called the express library.//

//Now we are creating route handlers which are associated with this express app.//
app.get ('/', (req, res) => {res.send({hi: 'there'});});


app.listen(5000);







