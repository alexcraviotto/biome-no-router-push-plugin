# No Router Push

A Biome GritQL plugin that flags uses of `router.push()` and suggests using `navigation.push()` instead.

## Why

`router.push()` can cause several issues in React Native applications, particularly when navigating between views in a stack navigator:

- **Double navigation:** Rapid or concurrent calls to `router.push()` can trigger the same navigation twice, pushing duplicate screens onto the stack.
- **Race conditions:** In async flows (e.g., after login or data submission), `router.push()` may fire before the navigation state has fully settled, leading to unexpected behavior.
- **Inconsistent stack state:** `router.push()` does not always respect the current stack context, which can result in screens being added to the wrong navigator or in an inconsistent order.

Using `navigation.push()` from React Navigation gives you direct access to the stack navigator's API, avoiding these pitfalls and providing more predictable navigation behavior.

## Plugin

```grit
language js

`$obj.push` where {
    $obj <: `router`,
    register_diagnostic(
        span = $obj,
        message = "Use navigation.push() instead of router.push()"
    )
}
```

## Installation

```bash
npm install -D biome-no-router-push
# or
bun add -d biome-no-router-push
```

Then add the plugin to your `biome.json`:

```json
{
    "plugins": ["./node_modules/biome-no-router-push/no_router_push.grit"]
}
```

## Examples

### Flagged

```js
const router = useRouter();
router.push("/dashboard");
```

```
  × Use navigation.push() instead of router.push()
```

### Clean

```js
const navigation = useNavigation();
navigation.push("/dashboard");
```
