import { randomUUIDv7 } from "bun";
import WebSocket, { WebSocketServer } from "ws";

let subscriptions: {
  [key: string]: {
    ws: WebSocket;
    rooms: string[];
  },
} = {};

const wss = new WebSocketServer({ port: 8080 }, () => {
  console.log("webSocket server is started on 8080");
});

wss.on("connection", function connection(ws) {
  const clientId = randomUUIDv7();
  subscriptions[clientId] = {
    ws: ws,
    rooms: [],
  };

  console.log("connection done");

  ws.on("message", function message(data) {
    const parsedData = JSON.parse(data.toString());
    
    if (parsedData.type === "SUBSCRIBE") {
      console.log("subscribe initiated");
      subscriptions[clientId]!.rooms.push(parsedData.rooms);
      console.log("subscribe done", subscriptions);
    }

    if (parsedData.type === "UNSUBSCRIBE") {
        console.log("unsubscribe initiated");
        delete subscriptions[clientId]
    }

    if(parsedData.type === "MESSAGE"){
     Object.keys(subscriptions).forEach(s=>{
        if(subscriptions[s]?.rooms.includes(parsedData.room)){
            ws.send(parsedData.message)
        }
     })
    }
  });

  ws.send("something");
});
