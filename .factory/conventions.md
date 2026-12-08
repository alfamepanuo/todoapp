# Conventions

## Validation
- Schemas live in shared, are strict and reject unknown fields with a validation error naming the field, on create and update alike; the server always re-validates. (found: the architect's report)
- Titles are trimmed then 1 to 200 characters; tags are at most 10, each trimmed 1 to 30 characters, lower-cased, deduplicated, without commas; the due date is YYYY-MM-DD; emails are valid, at most 254 characters, lower-cased. (found: the architect's report: titles are trimmed, then 1 to 200 characters)

## Error format
- Every action returns ok with data, or not ok with an error holding code, message and optional fields; codes are validation, unauthenticated, forbidden, not_found, conflict and internal. (found: the architect's report)
- fields maps an input field name to a list of messages; internal errors show a generic message and are logged with a request id. (found: the architect's report: fields maps an input field name to a list of messages)

## Identifiers
- Tasks and shares use database-generated uuid keys, validated as uuid before any query; Better Auth tables keep the library's own ids. (found: the architect's report)

## Dates and times
- Instants are timestamptz in UTC sent as ISO 8601; the due date is a calendar date with no time zone; overdue is computed in the browser; code reads time through an injectable clock. (found: the architect's report)

## Configuration
- Settings come from environment variables parsed once in the config module that fails fast; .env.example holds names only and real env files are git-ignored. (found: the architect's report)

## Logging
- An own small logger module writes JSON lines to stdout with action, outcome, duration and request id; it redacts secrets and masks emails, and console is not used. (you: recommended)

## Dependencies
- A dependency is added only by a ticket that needs it, one library per role, named in the pull request with its reason; the lockfile is committed. (found: the architect's report)
