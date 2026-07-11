# Todo Task Manager — CRUD API

## Task Overview

You are working on the backend API for a productivity app where users manage their daily to-do items. The API is built with Express.js and stores tasks in-memory. It already supports listing all tasks, fetching a task by ID, and creating new tasks with validation. However, the API is incomplete — tasks can be created but never modified or removed, and the request logging middleware the team relies on for observability is not yet functional. Your job is to complete the missing operations and activate logging so the API covers the full task lifecycle.

## Objectives

- The API must support updating an existing task by its ID — both `description` and `completed` can be updated independently or together in a single request
- If `description` is included in an update request, it must be a non-empty string; an empty or non-string value must be rejected with a structured 400 error before any change is applied
- An update request that omits `description` entirely must be accepted and apply only the fields that were provided, leaving everything else unchanged
- The API must support deleting a task by its ID, and the response must return the deleted task object to confirm the removal
- Attempting to update or delete a task ID that does not exist must return a structured 404 JSON error
- Every incoming request must be logged to the console with its HTTP method and URL before any route logic executes

## How to Verify

- Send an update request for a valid task ID with only `{ "completed": true }` — confirm the completion status changes and description remains untouched
- Send an update request with `{ "description": "" }` — confirm a structured 400 error is returned and the task is unchanged
- Send a delete request for a valid task ID — confirm the response contains the deleted task and it no longer appears in the full task list
- Send an update and a delete request for a non-existent ID such as `/tasks/999` — confirm both return a structured 404 error
- Start the server and make any request — confirm the method and URL appear in the console before the response arrives

## Helpful Tips

- Review how the existing POST handler is structured across the route, controller, and service layers before extending the same pattern
- Think about how validation that works for POST — where `description` is always required — needs to behave differently for an update where fields are optional
- Consider what the correct response shape and HTTP status code should be when a resource is not found versus when the input is invalid
- Explore how the existing middleware chain is assembled in `app.js` to understand where logging fits in the request lifecycle
