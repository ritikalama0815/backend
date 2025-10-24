const express = require('express')
const app = express()
const PORT = 8000

let data= ["ritika"]

//middleware
app.use(express.json())
// these are website endpoints
app.get('/', (req, res)=>{
    console.log("requested homepage")
    res.send(`
        <body>
         <h1>Home Page</h1>
            <p> ${JSON.stringify(data)}</p>
            <a href="/dashboard">Go to Dashboard</a>
        </body>
        <script>console.log('my script')</script>
        `)
})

app.get('/dashboard', (req, res)=>{
    res.send(`
        <body>
        <h1>dashboard</h1>
        <a href="/">Go to Home</a>
        </body>
        `)
})

//these are api endpoints
app.get('/api/data', (req, res)=>{
    console.log("This is api endpoint")
    res.send(data)
})

app.post('/api/data', (req, res)=>{
    const newEntry = req.body
    console.log(newEntry)
    data.push(newEntry.name)
    res.send(201)
})


app.delete('/api/data', (req, res)=>{
    console.log("Before delete:", data)
    data.pop()
    console.log("After delete:", data)
    console.log("deleted successfully")
    res.sendStatus(203)
})

app.listen(PORT, ()=> console.log(`Server ran on: ${PORT}`))