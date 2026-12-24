# Umoja Community — Design Document

## User Stories

1. As a visitor, I want to view all communities so that I can discover groups.
2. As a visitor, I want to search communities by name so that I can find a relevant group quickly.
3. As a member, I want to view one community so that I can learn about its purpose.
4. As an administrator, I want to create a community so that new groups can be made available.
5. As a member, I want each community to show its type so that I can identify the kind of group.
6. As a member, I want to see when a community was created so that I can understand its history.
7. As an administrator, I want missing community requests to return a clear not-found response so that clients can handle errors.

## Roles

- **Admin:** Can create communities and manage community information. In this Week 1 implementation, the create endpoint is not yet protected by authentication or authorization.
- **Member:** Can list communities, search by name, and view a community by its ID.

## Entities

The planned application domain contains five entities:

| Entity | Fields |
|---|---|
| **User** | `id`, `name`, `email`, `passwordHash`, `role`, `createdAt` |
| **Community** | `id`, `name`, `description`, `type`, `createdAt` |
| **Membership** | `id`, `userId`, `communityId`, `joinedAt`, `status` |
| **Post** | `id`, `communityId`, `userId`, `content`, `createdAt`, `updatedAt` |
| **Comment** | `id`, `postId`, `userId`, `content`, `createdAt`, `updatedAt` |

Only the **Community** entity is implemented in this first assignment. The other entities describe the planned architecture for later weeks.

## API

All routes use the global `/api` prefix.

| Method | Endpoint | Description | Success response |
|---|---|---|---|
| GET | `/api/communities` | List all communities; optional `?search=name` filters by community name | `200 OK` |
| GET | `/api/communities/:id` | Retrieve one community by ID | `200 OK`; `404 Not Found` if missing |
| POST | `/api/communities` | Create a community using `name`, `description`, and `type` | `201 Created` |

### Example request

```json
{
  "name": "Reading Circle",
  "description": "A community for people who enjoy reading.",
  "type": "social"
}
```

### Implementation notes

- Communities are stored in an in-memory array in `CommunitiesService`.
- Data is cleared when the server restarts; persistent storage will be added in a later week.
- Community IDs are generated with `randomUUID()`.
- Search is case-insensitive and matches part of the community name.
