export const suggestedAnswers = {

  technical: [
    {
      questionId: 1,
      question: "Explain the difference between == and === in JavaScript",
      modelAnswer:
        "The == operator checks for value equality with type coercion, meaning JavaScript will automatically convert types before comparing. For example, '5' == 5 returns true because the string '5' is coerced to a number. The === operator checks for strict equality — both the value AND the type must match. So '5' === 5 returns false. In professional code, === is always preferred because it avoids unexpected bugs caused by implicit type conversion.",
      keyPoints: [
        "== uses type coercion",
        "=== checks value AND type",
        "Always prefer === in production code",
        "Example: '5'==5 is true, '5'===5 is false",
      ],
      scoringKeywords: ["coercion", "type", "strict", "equality", "===" , "==", "convert"],
    },
    {
      questionId: 2,
      question: "What is the time complexity of binary search and why?",
      modelAnswer:
        "Binary search has a time complexity of O(log n). This is because at each step, the algorithm divides the search space in half. Starting with n elements, after one comparison you have n/2, then n/4, and so on. The number of steps needed is log base 2 of n. Binary search requires the array to be sorted beforehand. It is significantly more efficient than linear search O(n) for large datasets. Space complexity is O(1) for iterative implementation.",
      keyPoints: ["O(log n) time complexity", "Divides search space in half each step", "Array must be sorted", "O(1) space complexity for iterative"],
      scoringKeywords: ["log n", "binary", "sorted", "divide", "half", "O(log n)", "space complexity"],
    },
    {
      questionId: 3,
      question: "How does the event loop work in Node.js?",
      modelAnswer:
        "Node.js is single-threaded but handles asynchronous operations through the event loop. When Node starts, it executes synchronous code first. Asynchronous operations like file I/O, network requests, or timers are offloaded to libuv, which uses OS-level threads. When an async operation completes, its callback is placed in the event queue. The event loop continuously checks: is the call stack empty? If yes, it picks the next callback from the queue and executes it. This allows Node to handle thousands of concurrent connections without blocking.",
      keyPoints: [
        "Single-threaded with async I/O",
        "Call stack + event queue",
        "libuv handles async operations",
        "Non-blocking I/O model",
        "Callbacks/Promises execute when stack is empty",
      ],
      scoringKeywords: [
        "event loop",
        "single thread",
        "asynchronous",
        "callback",
        "non-blocking",
        "call stack",
        "queue",
        "libuv",
      ],
    },
    {
      questionId: 4,
      question: "Explain REST vs GraphQL. When would you choose each?",
      modelAnswer:
        "REST is an architectural style where each resource has its own URL endpoint and you use HTTP methods (GET, POST, PUT, DELETE) to interact with it. It can suffer from over-fetching (getting more data than needed) or under-fetching (needing multiple requests). GraphQL is a query language where the client specifies exactly what data it needs in a single request. Choose REST for simple CRUD applications, public APIs, or when caching is important. Choose GraphQL for complex frontends with varying data needs, mobile apps where bandwidth matters, or when multiple data sources need to be aggregated.",
      keyPoints: [
        "REST: resource-based URLs + HTTP methods",
        "GraphQL: single endpoint, client defines shape",
        "REST: over-fetching / under-fetching problem",
        "GraphQL: solves over/under fetching",
        "REST for simple APIs, GraphQL for complex data needs",
      ],
      scoringKeywords: ["REST", "GraphQL", "endpoint", "over-fetching", "under-fetching", "HTTP", "query", "schema", "resolver"],
    },
    {
      questionId: 5,
      question: "What is the difference between SQL and NoSQL databases?",
      modelAnswer:
        "SQL databases are relational — data is stored in structured tables with predefined schemas, and relationships between tables are managed with foreign keys and JOIN operations. Examples include PostgreSQL, MySQL, and SQLite. They are ideal when data is structured, consistent, and relationships matter. NoSQL databases are non-relational — data is stored as documents, key-value pairs, graphs, or wide columns. Examples include MongoDB (documents), Redis (key-value), and Cassandra (wide column). They scale horizontally more easily and handle unstructured or rapidly changing data well. Choose SQL for financial data, user accounts with relationships. Choose NoSQL for real-time apps, large-scale content, or flexible schemas.",
      keyPoints: [
        "SQL: structured tables, fixed schema",
        "NoSQL: flexible schema (document/key-value/graph)",
        "SQL: ACID compliance, strong consistency",
        "NoSQL: horizontal scaling, eventual consistency",
        "Examples: PostgreSQL vs MongoDB",
      ],
      scoringKeywords: ["relational", "schema", "table", "NoSQL", "document", "horizontal scaling", "ACID", "MongoDB", "PostgreSQL", "key-value"],
    },
    {
      questionId: 6,
      question: "How would you optimize a slow database query?",
      modelAnswer:
        "First I would use EXPLAIN or EXPLAIN ANALYZE to understand the query execution plan and identify bottlenecks. Common optimizations include: adding appropriate indexes on columns used in WHERE, JOIN, or ORDER BY clauses; avoiding SELECT * and fetching only needed columns; rewriting subqueries as JOINs which databases optimize better; using query caching; paginating large result sets instead of loading everything; denormalizing data for read-heavy tables; and partitioning large tables. If the database itself is overloaded, solutions include read replicas, connection pooling, or introducing a caching layer like Redis for frequently accessed data.",
      keyPoints: [
        "Use EXPLAIN to identify bottleneck",
        "Add indexes on WHERE/JOIN columns",
        "Avoid SELECT *",
        "Use caching (Redis) for frequent queries",
        "Consider pagination and denormalization",
      ],
      scoringKeywords: ["index", "EXPLAIN", "query plan", "cache", "Redis", "SELECT *", "JOIN", "pagination", "replica", "partition"],
    },
    {
      questionId: 7,
      question: "Explain the concept of closures in JavaScript with an example",
      modelAnswer:
        "A closure is a function that remembers the variables from its outer scope even after the outer function has finished executing. In JavaScript, every function creates a closure over its enclosing scope. A classic example: if you have a counter function that declares a variable count and returns an inner function that increments and returns count, the inner function forms a closure — it keeps a reference to count. Each call to the outer function creates a new independent closure, so multiple counters do not share state. Closures are used for data encapsulation, factory functions, and in callbacks and event handlers.",
      keyPoints: [
        "Function remembers outer scope after execution",
        "Creates private state / data encapsulation",
        "Used in callbacks, event handlers, factory functions",
        "Each closure has its own independent scope",
      ],
      scoringKeywords: ["closure", "outer scope", "encapsulation", "private", "inner function", "lexical scope", "reference", "callback"],
    },
    {
      questionId: 8,
      question: "What is CI/CD and why is it important?",
      modelAnswer:
        "CI stands for Continuous Integration — the practice of automatically building and testing code every time a developer pushes changes to the repository. CD stands for Continuous Delivery or Continuous Deployment — automatically deploying validated code to staging or production environments. Tools commonly used include GitHub Actions, Jenkins, CircleCI, and GitLab CI. CI/CD is important because it catches bugs early before they reach production, reduces manual deployment errors, speeds up the release cycle, and enables teams to ship smaller and more frequent updates with confidence. It is a core practice in modern DevOps.",
      keyPoints: [
        "CI: auto build and test on every commit",
        "CD: auto deploy to staging/production",
        "Tools: GitHub Actions, Jenkins, CircleCI",
        "Benefits: early bug detection, faster releases, less manual error",
      ],
      scoringKeywords: ["continuous integration", "continuous deployment", "pipeline", "automated", "testing", "GitHub Actions", "Jenkins", "DevOps", "build"],
    },
  ],

  behavioral: [
    {
      questionId: 1,
      question: "Tell me about a time you had to meet a very tight deadline.",
      modelAnswer:
        "A strong answer uses the STAR method. Situation: briefly describe the project and why the deadline was tight. Task: explain your specific responsibility. Action: describe exactly what you did — prioritized tasks, communicated with the team, cut non-essential features, worked extended hours, broke the work into hourly milestones. Result: state the outcome — did you meet the deadline? What was the impact? What did you learn? The key is to be specific with real numbers and outcomes, show that you stayed calm under pressure, and demonstrate that you communicated proactively rather than hiding problems.",
      keyPoints: ["Use STAR: Situation, Task, Action, Result", "Be specific — give real project details", "Show proactive communication", "Mention what you learned from the experience"],
      scoringKeywords: ["situation", "task", "action", "result", "deadline", "prioritize", "communicate", "team", "delivered", "learned"],
    },
    {
      questionId: 2,
      question: "Describe a situation where you disagreed with a teammate.",
      modelAnswer:
        "Use the STAR method. Describe the disagreement clearly — what was the technical or process decision in dispute. Explain that you first tried to understand their perspective by listening and asking questions. Then explain how you presented your own view with evidence — data, examples, or industry best practices — rather than emotion. Describe how you reached a resolution: compromise, escalation to a senior, or agreeing to test both approaches. Conclude with the outcome and what it taught you about professional disagreement. Avoid making the other person sound incompetent — show mutual respect throughout.",
      keyPoints: ["Show you listened first before arguing", "Used evidence not emotion to make your case", "Reached a constructive resolution", "Maintained the professional relationship"],
      scoringKeywords: ["disagreed", "listen", "perspective", "evidence", "compromise", "resolve", "respect", "outcome", "communicate", "team"],
    },
    {
      questionId: 3,
      question: "Tell me about the most challenging project you have worked on.",
      modelAnswer:
        "Describe the project briefly — what it was, the team size, your role, and why it was challenging (technical complexity, unclear requirements, tight timeline, legacy codebase). Focus on what YOU specifically did to overcome the challenge — not just what the team did. Show problem-solving: how you broke down the problem, researched solutions, sought help when stuck, and iterated. End with the concrete outcome (shipped on time, improved performance by X%, positive user feedback) and what you personally learned. This is your chance to show technical depth AND soft skills simultaneously.",
      keyPoints: ["Describe WHY it was challenging specifically", "Focus on your personal contribution not just the team", "Show problem-solving process step by step", "End with measurable outcome and personal learning"],
      scoringKeywords: ["challenge", "overcame", "solution", "learned", "complex", "team", "delivered", "impact", "problem", "approach"],
    },
    {
      questionId: 4,
      question: "Give an example of a time you showed leadership.",
      modelAnswer:
        "Leadership does not require a formal title. Describe a situation where you took initiative — perhaps you noticed a process inefficiency and proposed a solution, mentored a junior team member, organized a team during a crisis when no one else stepped up, or drove a technical decision when the team was stuck. Use STAR: what was the situation, what leadership action did you take, and what was the result? Show that leadership meant serving the team rather than controlling it. Demonstrate that your initiative had a positive measurable impact.",
      keyPoints: ["Leadership without formal title is valid", "Show initiative and taking ownership", "Focus on serving/helping others not just directing", "Measurable positive outcome for the team"],
      scoringKeywords: ["initiative", "led", "team", "impact", "mentored", "organized", "ownership", "result", "volunteer", "stepped up"],
    },
    {
      questionId: 5,
      question: "Tell me about a time you made a mistake at work.",
      modelAnswer:
        "Be honest — interviewers can tell when answers are fabricated. Describe a real mistake: a bug you introduced, a miscommunication, a wrong technical decision. The key structure: what happened, how you discovered it, what you did immediately to fix it (transparency with the team, rollback, hotfix), and most importantly — what process you changed to prevent it from happening again. Interviewers are not looking for perfection — they are looking for accountability, transparency, and a growth mindset. Never blame others. Take full ownership of your part.",
      keyPoints: ["Be honest and specific about the actual mistake", "Show immediate accountability — told team right away", "Explain exactly how you fixed it", "Describe the process change you made to prevent recurrence"],
      scoringKeywords: ["mistake", "accountability", "fixed", "learned", "transparent", "honest", "prevented", "improved", "responsible", "process"],
    },
    {
      questionId: 6,
      question: "Describe a time you had to learn a new technology quickly.",
      modelAnswer:
        "Describe the context — why did you need to learn it quickly? (new project, team requirement, production issue). Explain your learning strategy: official documentation first, then build a small prototype, then apply to the real task. Show that you know how to learn efficiently — you did not try to learn everything, you identified the 20% of knowledge that would solve 80% of the problem. Mention specific resources you used. Show the outcome: you successfully delivered using the new technology within the required timeframe. This question tests self-directed learning ability.",
      keyPoints: ["Describe your specific learning strategy step by step", "Show focused learning — not trying to learn everything at once", "Mention specific resources (docs, tutorials, projects)", "Demonstrate successful delivery with the new technology"],
      scoringKeywords: ["learned", "documentation", "prototype", "applied", "delivered", "strategy", "resource", "quickly", "new technology", "outcome"],
    },
    {
      questionId: 7,
      question: "Tell me about a time you received difficult feedback.",
      modelAnswer:
        "Describe the feedback clearly and honestly — do not soften it so much that it sounds trivial. Show that your first reaction was to listen fully without being defensive. Describe how you took time to reflect on whether the feedback was valid. If it was valid: explain the specific changes you made. If you disagreed: explain how you respectfully discussed it with the person. End with how the experience made you better. Interviewers want to see emotional maturity, coachability, and the ability to separate criticism of work from criticism of self.",
      keyPoints: ["Describe the feedback clearly and honestly", "Show you listened without being defensive", "Reflect and evaluate the feedback objectively", "Made specific changes OR had respectful discussion if you disagreed"],
      scoringKeywords: ["feedback", "listened", "reflect", "defensive", "improved", "changed", "coachable", "grew", "action", "responded"],
    },
    {
      questionId: 8,
      question: "Describe a situation where you had to work with a difficult team member.",
      modelAnswer:
        "Avoid making this sound like a complaint session. Describe the difficulty professionally — perhaps communication styles clashed, work quality was inconsistent, or there was a personality conflict. Focus on what YOU did: initiated a private conversation, tried to understand their perspective, found common ground, focused on shared goals rather than personal differences, or involved a manager when necessary. Show that you maintained professionalism throughout and that the team outcome was not compromised. End with what you learned about working with diverse personalities.",
      keyPoints: ["Describe objectively without sounding like a complaint", "Show you addressed it directly through private conversation first", "Focus on shared goals not personal differences", "Professional outcome maintained despite the difficulty"],
      scoringKeywords: ["communication", "conversation", "professional", "resolved", "perspective", "conflict", "team", "outcome", "manager", "approached"],
    },
  ],

  "system-design": [
    {
      questionId: 1,
      question: "How would you design a URL shortener for 100 million users?",
      modelAnswer:
        "Start with requirements: functional (create short URL, redirect to original, analytics) and non-functional (high availability, low latency, scalability). Core components: a web server to receive requests, a database to store URL mappings, and a cache layer. For the short URL generation use a base62 encoding of an auto-incrementing ID or a hash of the original URL. Database: use a NoSQL store like Cassandra or DynamoDB for the URL mappings since it scales horizontally. Add a Redis cache for the most frequently accessed URLs — 80% of traffic hits 20% of URLs. Use a CDN for global low-latency redirects. Estimate: 100M users, ~10M URLs/day, need ~1TB storage per year. Handle collisions in the hash approach with retry logic.",
      keyPoints: [
        "Clarify functional and non-functional requirements first",
        "Base62 encoding for short URL generation",
        "NoSQL DB (Cassandra/DynamoDB) for URL mappings",
        "Redis cache for hot URLs (80/20 rule)",
        "Estimate storage and request volume",
      ],
      scoringKeywords: ["base62", "hash", "cache", "Redis", "NoSQL", "Cassandra", "database", "scalability", "CDN", "requirements", "availability", "latency"],
    },
    {
      questionId: 2,
      question: "Design a real-time chat application like WhatsApp.",
      modelAnswer:
        "Key components: client apps, a WebSocket server for real-time bidirectional messaging, a message queue (Kafka or RabbitMQ) for reliable delivery, a database for message persistence (Cassandra works well for time-series message data), and a presence service to track online/offline status. For message delivery: sender sends to WebSocket server, which publishes to message queue, consumer writes to DB and pushes to recipient's WebSocket connection. For offline users: store messages in DB and deliver on reconnection. For group chats: fan-out on write (push to all members' queues) or fan-out on read. Use end-to-end encryption with public key exchange on registration. Scale WebSocket servers horizontally with a load balancer using sticky sessions.",
      keyPoints: [
        "WebSockets for real-time bidirectional connection",
        "Message queue (Kafka) for reliable delivery",
        "Cassandra for message storage (time-series)",
        "Presence service for online status",
        "Fan-out strategy for group messages",
      ],
      scoringKeywords: ["WebSocket", "real-time", "Kafka", "message queue", "Cassandra", "presence", "fan-out", "encryption", "offline", "delivery", "scalability"],
    },
    {
      questionId: 3,
      question: "How would you design a notification system for 10 million notifications per day?",
      modelAnswer:
        "The system needs to handle push (mobile), email, and in-app notifications. Core components: notification service (receives trigger events), a message queue (Kafka with separate topics per notification type), notification workers that consume from queue and call delivery providers (FCM for Android, APNs for iOS, SendGrid for email), and a user preferences service that checks opt-in/opt-out settings before sending. For scale: the queue decouples the trigger from delivery, allowing workers to scale independently. Rate limiting prevents notification spam per user. Store notification history in a time-series database for the in-app notification centre. Use exponential backoff for failed deliveries.",
      keyPoints: [
        "Separate queue topics per notification type",
        "Workers for each channel (push/email/in-app)",
        "User preferences service for opt-out",
        "Rate limiting per user",
        "Retry with exponential backoff for failures",
      ],
      scoringKeywords: ["Kafka", "queue", "FCM", "APNs", "push", "email", "worker", "rate limit", "retry", "preference", "decouple", "scale"],
    },
    {
      questionId: 4,
      question: "Design a ride-sharing application like Uber.",
      modelAnswer:
        "Key services: user service (auth, profiles), driver service (location updates, availability), matching service (connects riders to nearby drivers), trip service (manages active trips), payment service, notification service. Location tracking: drivers send GPS coordinates every 4 seconds — store in Redis geospatial index (GEOADD) for fast proximity queries. Matching algorithm: find drivers within X km radius, rank by distance and rating, send offer to best match, if declined offer to next. Real-time communication via WebSockets for location updates during trip. Database choices: PostgreSQL for transactional data (payments, trip history), Redis for real-time location, Cassandra for analytics. Surge pricing: demand/supply ratio calculation service.",
      keyPoints: [
        "Redis geospatial for real-time driver location",
        "WebSockets for live location updates during trip",
        "Separate microservices for matching, trips, payments",
        "GPS update every 4 seconds stored in Redis",
        "PostgreSQL for transactions, Cassandra for analytics",
      ],
      scoringKeywords: ["geospatial", "Redis", "WebSocket", "matching", "microservice", "GPS", "location", "PostgreSQL", "payment", "real-time", "proximity", "surge"],
    },
    {
      questionId: 5,
      question: "How would you design a cache system? Redis vs Memcached?",
      modelAnswer:
        "A cache sits between the application and the database, storing frequently accessed data in memory for fast retrieval. Cache strategies: Cache-aside (app checks cache first, on miss fetches from DB and populates cache), Write-through (writes go to cache and DB simultaneously), Write-back (writes to cache first, DB updated asynchronously). Redis vs Memcached: Redis supports rich data structures (strings, lists, sets, hashes, sorted sets), persistence to disk, pub/sub messaging, Lua scripting, and clustering. Memcached is simpler, multi-threaded, and slightly faster for pure string key-value caching. Choose Redis for most modern applications due to its versatility. Cache eviction policies: LRU (Least Recently Used) is most common. Set appropriate TTL (Time to Live) to prevent stale data.",
      keyPoints: ["Cache-aside, Write-through, Write-back strategies", "Redis: rich data structures, persistence, pub/sub", "Memcached: simpler, faster for pure key-value", "LRU eviction policy", "Set TTL to prevent stale data"],
      scoringKeywords: ["Redis", "Memcached", "cache-aside", "write-through", "LRU", "TTL", "eviction", "persistence", "data structure", "stale", "memory"],
    },
    {
      questionId: 6,
      question: "Microservices vs monolithic architecture — when to choose each?",
      modelAnswer:
        "A monolithic architecture has all components in a single deployable unit — simpler to develop, test, and deploy initially. Good for small teams, early-stage products, and when the domain is not well understood yet. Microservices split the application into small independent services, each responsible for one business capability, communicating via APIs or message queues. Benefits: independent scaling, independent deployment, technology flexibility, fault isolation. Challenges: distributed system complexity, network latency, data consistency across services, operational overhead (service discovery, distributed tracing, API gateway). Choose monolith first, then extract services when you have clear boundaries and scaling needs. Never start with microservices for a new product.",
      keyPoints: ["Monolith: simpler, better for early stage", "Microservices: independent scaling and deployment", "Microservices challenges: distributed complexity", "Start monolith, extract to microservices when needed", "Communication via REST APIs or message queues"],
      scoringKeywords: ["monolith", "microservice", "independent", "deploy", "scale", "API gateway", "service discovery", "fault isolation", "complexity", "boundary", "communication"],
    },
    {
      questionId: 7,
      question: "Design a database schema for an e-commerce platform.",
      modelAnswer:
        "Core entities: Users (id, name, email, address), Products (id, name, description, price, stock_count, category_id), Categories (id, name, parent_id for hierarchy), Orders (id, user_id, status, total, created_at), OrderItems (id, order_id, product_id, quantity, price_at_purchase), Cart (id, user_id), CartItems (id, cart_id, product_id, quantity), Payments (id, order_id, amount, method, status). Key design decisions: store price_at_purchase in OrderItems to preserve historical prices if product price changes; use soft delete for products (is_deleted flag) to preserve order history; add indexes on user_id in Orders, product_id in OrderItems for fast queries; use database transactions for order placement to ensure atomicity across Orders, OrderItems, and stock decrement.",
      keyPoints: ["Separate Orders and OrderItems tables", "Store price_at_purchase to handle price changes", "Use transactions for order placement atomicity", "Index user_id and product_id for performance", "Soft delete products to preserve order history"],
      scoringKeywords: ["schema", "entity", "primary key", "foreign key", "index", "transaction", "atomicity", "normalization", "order", "product", "relationship", "JOIN"],
    },
    {
      questionId: 8,
      question: "Explain database scaling — sharding, replication, and partitioning.",
      modelAnswer:
        "Replication copies data across multiple database servers. Read replicas offload read traffic from the primary — writes go to primary, reads go to replicas. Provides high availability — if primary fails, promote a replica. Sharding (horizontal partitioning) splits data across multiple database instances based on a shard key (e.g. user_id % number_of_shards). Each shard holds a subset of the data. Enables horizontal scaling for write-heavy workloads but adds complexity: cross-shard queries are expensive, and resharding is difficult. Vertical partitioning splits tables by columns — put frequently accessed columns in one table and rarely accessed columns in another (improves cache efficiency). Choose replication first for read scaling; add sharding only when write throughput exceeds single-node capacity.",
      keyPoints: ["Replication: copies for read scaling and high availability", "Sharding: horizontal split by shard key for write scaling", "Vertical partitioning: split by columns", "Sharding tradeoff: complex cross-shard queries", "Replication first, sharding only when necessary"],
      scoringKeywords: ["replication", "sharding", "shard key", "replica", "partition", "horizontal", "vertical", "write", "read", "availability", "scale", "primary"],
    },
  ],
};
