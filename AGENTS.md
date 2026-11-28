# Agent Guidelines for shelter-flow

This project uses the event-modeling-to-code blueprint pattern. Follow these guidelines to avoid common pitfalls.

## 1. Always use the message factory

All messages (commands, events, queries) are created through the `messageFactory()` and must NOT be instantiated manually.

- Command and event metadata (uuid, createdAt, etc.) is automatically generated
- Message metadata is passed through the entire command/event chain
- Never create a command/event object with `{name: "...", payload: {...}}`

## 2. Check for existing boilerplate first

Before implementing any feature, check if the code was already generated:

```bash
npx app list
```

If the context/command/event/information/prjcase/automation is not listed, first generate it with the codegen CLI:

```bash
# Generate context
npx app codegen context <ContextName>

# Generate command
npx app codegen command <ContextName> <CommandName>

# Generate event
npx app codegen event <ContextName> <CommandName> <EventName>

# Generate information
npx app codegen information <ContextName> <InformationName>

# Generate projection case
npx app codegen prjcase <ContextName> <InformationName> <EventName>
```

**DO NOT** create files by hand. The boilerplate structure must be followed strictly.

## 3. Understand the boilerplate structure

Each command has these required files:

- `commands/<command>/payload.ts` - TypeScript type for command payload
- `commands/<command>/prepare.ts` - Loads state before handle (uses `services.get<T>()`)
- `commands/<command>/handle.ts` - Business logic, returns events
- `commands/<command>/state.ts` - Type for prepared state

Each event has:

- `commands/<command>/events/<event>.ts` - Event type

Each information has:

- `information/<info>/query.ts` - Query type
- `information/<info>/resolve.ts` - Query resolver
- `information/<info>/projection/<event>/` - apply functions

## 4. ServiceRegistry vs Context methods

- `services.get<T>(name)` - Get a registered service (e.g., `multi-model-store`)
- `contextModule.resolve(query)` - Query information projections from within a command

## 5. Error handling

- Throw errors in `handle()` to reject commands (e.g., "Capacity must be at least 1")
- Validate all inputs in `handle()` before creating events
- Return empty event array `[]` if no action is needed

## 6. Testing

After implementation, test with:

```bash
# List available commands
npx app list

# Execute a command
npx app handle <ContextName.CommandName> '<json-payload>'

# Resolve a query
npx app resolve <ContextName.QueryName> '<json-payload>'
```

## 7. Compilation verification

After making changes, verify they compile correctly with:

```bash
npx tsc --noEmit
```

This catches type errors before testing or committing changes.

## 8. Common pitfalls

- ❌ Manually creating command/event objects instead of using messageFactory
- ❌ Creating files by hand instead of using codegen CLI
- ❌ Using `services.resolve()` instead of `contextModule.resolve()`
- ❌ Not importing the context module correctly in prepare.ts (use relative paths)
