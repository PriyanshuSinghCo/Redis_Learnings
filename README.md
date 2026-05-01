# 🚀 Redis Learning Notes (Beginner → Advanced)

This repository contains my personal notes, examples, and hands-on practice while learning **Redis** from basic to advanced level.

---

## 📌 What I’m Learning

* Redis fundamentals
* Key-value storage
* Data structures (String, Hash, List, Set, Sorted Set)
* Key namespacing
* JSON handling in Redis
* Caching strategies
* Rate limiting
* Session management
* Real-world backend use cases

---

# 🧠 1. What is Redis?

Redis (Remote Dictionary Server) is an **in-memory key-value database** used for:

* ⚡ Caching
* 🔐 Authentication & sessions
* 📊 Real-time analytics
* 🚀 Performance optimization

---

# ⚙️ 2. Basic Commands

## 🔹 SET

```bash
SET key value
```

## 🔹 GET

```bash
GET key
```

## 🔹 DEL

```bash
DEL key
```

---

# 🧩 3. Key Namespacing

Redis does not support real folders, so we use **naming conventions**:

```bash
app:entity:id:field
```

### ✅ Example

```bash
user:1:name
user:1:email
cart:1
```

### 🚀 Benefits

* Better organization
* Easy querying
* Scalable structure

---

# 📦 4. Redis Data Structures

## 🔹 String

```bash
SET user:1 "Priyanshu"
```

---

## 🔹 Hash

```bash
HSET user:1 name "Priyanshu" age 20
HGETALL user:1
```

👉 Best for storing objects

---

## 🔹 List

```bash
LPUSH notifications:1 "Hello"
LRANGE notifications:1 0 -1
```

---

## 🔹 Set

```bash
SADD tags "nodejs"
SMEMBERS tags
```

---

## 🔹 Sorted Set

```bash
ZADD leaderboard 100 user1
ZREVRANGE leaderboard 0 10
```

---

# 🧾 5. JSON Handling in Redis

## 🔴 Using Normal Redis

```bash
SET user:1 '{"name":"Priyanshu"}'
```

👉 Stored as string ❌

---

## 🟢 Using RedisJSON

```bash
JSON.SET user:1 $ '{"name":"Priyanshu","age":25}'
JSON.GET user:1
```

---

## 🔥 Update Specific Field

```bash
JSON.SET user:1 $.age 26
```

---

## 📍 Access Nested Data

```bash
JSON.GET user:1 $.location.city
```

---

# ⚡ 6. Caching

```bash
SETEX cache:products 60 "[data]"
```

👉 Cache expires in 60 seconds

---

# 🔐 7. Authentication (JWT + Redis)

```bash
SET auth:refreshToken:1 "token123"
DEL auth:refreshToken:1
```

---

# 🚫 8. Rate Limiting

```bash
INCR rateLimit:1
EXPIRE rateLimit:1 60
```

---

# 🛒 9. Cart Example

```bash
HSET cart:1 product_101 2
HSET cart:1 product_202 1
```

---

# 🔔 10. Notifications

```bash
LPUSH notifications:1 "New message"
LRANGE notifications:1 0 -1
```

---

# 🧠 11. Best Practices

* ✅ Use `:` for namespacing
* ❌ Avoid `KEYS` in production (use `SCAN`)
* ✅ Use HASH for objects
* ✅ Use TTL for cache
* Keep keys short & meaningful

---

# ⚔️ 12. When to Use What?

| Use Case      | Data Type  |
| ------------- | ---------- |
| Simple value  | String     |
| Object        | Hash       |
| Nested object | JSON       |
| Queue         | List       |
| Unique values | Set        |
| Ranking       | Sorted Set |

---

# 🎯 13. Interview Notes

> Redis is an in-memory key-value store used for caching, session management, and real-time applications.

> RedisJSON allows storing structured JSON with partial updates using JSONPath.

---

# 🚀 14. Future Learning Goals

* [ ] Redis with Node.js (ioredis)
* [ ] Redis Pub/Sub
* [ ] Redis Streams
* [ ] Distributed caching
* [ ] Redis Cluster

---

# 🙌 Author

**Priyanshu Singh**

---

# ⭐ If you find this useful

Give a star ⭐ to stay motivated!
