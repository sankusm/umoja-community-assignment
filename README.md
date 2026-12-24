# Umoja Community API

Week 1 NestJS project for the Umoja Community assignment.

## Requirements

- Node.js 18 or newer
- npm

## Install and run

```bash
npm install
npm run start:dev
```

The API runs at `http://localhost:3000` and uses the global `/api` prefix.

## Test

```bash
npm test
npm run test:e2e
npm run build
```

## Try the endpoints

Create a community:

```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Reading Circle","description":"A community for readers","type":"social"}'
```

List all communities:

```bash
curl http://localhost:3000/api/communities
```

Search by name:

```bash
curl "http://localhost:3000/api/communities?search=reading"
```

Get one community (replace the ID with the ID returned by POST):

```bash
curl http://localhost:3000/api/communities/COMMUNITY_ID
```

A missing ID returns `404 Not Found`.

## Notes

This assignment intentionally stores data in memory. Restarting the server clears the list.
