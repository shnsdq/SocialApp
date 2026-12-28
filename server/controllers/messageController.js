
//Create an empty object to store ServerSide Event connections
const connections = {};

//Controller function for the SSE endpoint
export const sseController = (req, res) => {
    const { userId } = req.params
    console.log('New Client Connected:', userId)

    //Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    //Add the Client's rsponse object to the connection object
    connections[userId] = res

    //Send an initial event to the client
    res.write('log: Connected to SSE stream\n\n');

    //Handle client disconnection
    req.on('close', () => {
        //Remove client's response object from the connections array
        delete connections[userId];
        console.log('Client disconnected');
    })
}


