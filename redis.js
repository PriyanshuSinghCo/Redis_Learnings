import { createClient } from "redis";

const redisClient = await createClient().connect();

redisClient.on("error", (err) => {
    console.log("Redis Client Error", err);
    process.exit(1);
});


redisClient.getJSON = async function(key) {
    const data = await this.get(key); // here "this" represent the redisClient
    return JSON.parse(data);
}

redisClient.setJSON = async function(key, data) {
    const result = await this.set(key, JSON.stringify(data)); // here "this" represent the redisClient
    return result;
}

export default redisClient;