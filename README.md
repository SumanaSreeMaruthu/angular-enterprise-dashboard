# Angular Enterprise Dashboard

Standalone Angular 19 + AG Grid 33 frontend for five Spring Boot portfolio projects.

## Start

```bash
npm install
npm start
```

Visit http://localhost:4200. The Angular development proxy routes cases to port 8081, transactions to 8082, reviews to 8083, documents to 8084, and workflows to 8085. **These are proxy conventions, not backend defaults:** configure each Spring Boot application to listen on its assigned port or edit `proxy.conf.json`.

Features: reusable AG Grid with sorting, filtering, floating filters and pagination; global text search; create and delete where supported; case status updates and AI summary; document AI Q&A; five workspaces. Backend services must be running for live data. Authentication and production deployment are not implemented.
