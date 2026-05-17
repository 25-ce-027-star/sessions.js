
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');


const app = express();
app.use(session({
    secret: 'secretpassword',
    resave: false,
    saveUninitialized: false,

    store:MongoStore.create({mongoUrl : 'mongodb://127.0.0.1:27017/sessiondb',
    collectionname:'mysession'}),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}))
app.get('/', (req, res) => {
    if (req.session.username) {
        res.send(`<h1>username form session is : ${req.session.username}</h1>`);

    } else {

        res.send('<h1>no user naame found in session</h1>');
    }
});

app.get('/set-username', (req, res) => {
    req.session.username = 'yahu'
    res.send('<h1>user name has been set in session</h1>');
});


app.get('/get-username', (req, res) => {
    if (req.session.username) {
        res.send('<h1>username form session is : ${req.session.username}</h1>');

    } else {

        res.send('<h1>no user naame found in session</h1>');
    }
});



app.get('/destroy', (req, res) => {
 req.session.destroy((err)=>{
if(err){
    res.status(500).send('failed to distroy session')
}else{
res.send('session distroy succesfully.')
}})
});
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
