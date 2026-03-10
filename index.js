import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

const DAIRY = {};
const EMAILS = new Set();

app.post('/signup', (req,res)=>{
    const {name, email, password} = req.body;
    if(EMAILS.has(email)){
        return res.status(400).json({error: 'Email already taken'});

    }

    //create atoken for user
    const token = `${Date.now()}`;
    //Do a entry in dairy
    DAIRY[token] = {name, email, password};
    EMAILS.add(email);

    return res.json({status:'success', token});
});

app.post('/me',(req,res) =>{
    const {token} = req.body;
    if(!token){
        return res.status(400).json({error:'Missing Token'});
    }
    if(!(token in DAIRY)){
        return res.status(400).json({error:"Invalid Token"});
    }

    const entry = DAIRY[token];

    return res.json({data: entry});
});

app.post('/private-data',(req,res) =>{
    const {token} = req.body;
    if(!token){
        return res.status(400).json({error:'Missing Token'});
    }
    if(!(token in DAIRY)){
        return res.status(400).json({error:"Invalid Token"});
    }

    const entry = DAIRY[token];

    return res.json({data: {privateData:'Access granted'}});
});
app.listen(PORT,() => console.log(`Server started on PORT ${PORT}`));
