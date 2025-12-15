#! /usr/bin/env bun

import figlet from "figlet";
import index from "./index.html"
console.log("Hello via Bun!");

const server = Bun.serve({
  port: 3000,
  routes: {
    "/": index,
    "/figlet": () => {
        const body = figlet.textSync("HELLO FROM BUN!", {

        })
        console.log(body)
        return new Response(body)
    }}
});

console.log(`Listening on ${server.url}`);
console.log(figlet.textSync("HELLO FROM BUN!"))