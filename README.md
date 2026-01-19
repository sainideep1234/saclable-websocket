# scalable-websocket

postman test

#### UNSUBSCRIBE

```
{
    "type":"UNSUBSCRIBE",
    "room":"room1"
}
```

#### SUBSCRIBE

```
{
    "type":"SUBSCRIBE",
    "room":"room1"
}
```

#### MESSAGE

```
{
    "type":"MESSAGE",
    "room":"room1",
    "message":"hello from room1"
}
```

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.2.21. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
