import redisClient from "./redis.js";

const result = await redisClient.setJSON("test", { user: "Priyanshu" });
const getResult = await redisClient.getJSON("test", { user: "Priyanshu" });

console.log(result);
console.log(getResult);

redisClient.quit();