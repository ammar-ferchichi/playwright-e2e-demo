# Test design (ISTQB ch. 4)

## Equivalence partitions and boundary values – checkout form
| Field | Valid partitions | Invalid partitions | Boundary / special cases | Test cases derived |
|---|---|---|---|---|
| First name | | | | |
| Last name | | | | |
| Postal code | | | | |

## Decision table – login
| Username \ Password | empty | correct | wrong |
|---|---|---|---|
| empty | | | |
| valid (standard_user) | | | |
| locked (locked_out_user) | | | |
Missing combinations in tests/ui/login.spec.ts: …

## State transition – cart and checkout
States: empty → has items → checkout info → overview → complete (+ cancel paths)
Transitions and derived tests: …

## Exploratory charters – performance_glitch_user
1. Explore … with … to discover …
