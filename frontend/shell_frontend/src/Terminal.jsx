import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import '@xterm/xterm/css/xterm.css'  
import { FitAddon } from '@xterm/addon-fit'
import { use } from 'react';
const TerminalComponent=()=>{
    const terminalRef=useRef(null);
    const xtermRef=useRef(null);
    useEffect(()=>{
        const terminal = new Terminal({
    cols: 80,                    // width in characters
    rows: 24,                    // height in characters
    cursorBlink: true,           // cursor blinks
    cursorStyle: 'block',        // 'block', 'underline', 'bar'
    fontSize: 14,                // font size in px
    fontFamily: 'Courier New',   // font family
    theme: {
        background: '#1e1e1e',   // dark background
        foreground: '#ffffff',   // white text
        cursor: '#ffffff',       // cursor color
    },
    scrollback: 1000,            // how many lines to keep in scroll history
    convertEol: true,            // converts \n to \r\n automatically
})
    const fitAddon = new FitAddon()
    terminal.loadAddon(fitAddon);
        terminal.open(terminalRef.current);
        xtermRef.current = terminal;
        terminal.write('Hello from xterm.js\r\n')
             const handleResize = () => fitAddon.fit()
        window.addEventListener('resize', handleResize)
        let command = ""
          terminal.onData(async (data) => {
            command=command+data;
        //   terminal.write(data)   
         if (data === '\x7F') {
             if (command.length > 0) {
            command = command.slice(0, -1)
            terminal.write('\b \b')
            }
    } 
    else if (data === '\r') {
            
        terminal.write('\r\n')

        console.log("Sending command:", command)

        try {

            const response = await fetch("http://localhost:3000/command", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    command: command
                })
            })

            const result = await response.text()
            terminal.write(result)
            terminal.write('\r\n$ ')

        } catch (error) {

            terminal.write("Error connecting to backend\r\n")

        }

        command = ""

    } 
    else {
        terminal.write(data)
    }
    })
         return () => {
            window.removeEventListener('resize', handleResize)
            terminal.dispose()

        }
    },[])
   return(
    <>
        <div ref={terminalRef}
        style={{ width: '100%', height: '100%' }}>
        </div> 
    </>
   )
}
export default TerminalComponent;