import nodePty from 'node-pty'
import os from 'os'
import express from 'express'
import cors from 'cors'
const app = express()
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
    res.json({
        message: "this is shell project"
    })
})
let lastOutput = ""
app.post("/command", (req, res) => {
    const command = req.body.command
    shellProcess.write(`${command}\r`)
     setTimeout(()=>{
       res.send(lastOutput)
    },1000)
    lastOutput = ""
})
const shell = os.platform() === 'win32' ? 'powershell.exe' : 'bash'
const shellProcess = nodePty.spawn(shell, [], {
    name: 'xterm-color',
    cols: 80,
    rows: 30,
    cwd: process.env.USERPROFILE || process.env.HOME,
    env: process.env
})
shellProcess.onData(data => {
    console.log(data)
    lastOutput += data
})
app.listen(3000, () => {
    console.log("server is running on port 3000")
})