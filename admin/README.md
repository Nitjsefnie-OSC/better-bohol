# Better Bohol admin

The screens staff use to write, review and publish. They work, but they are not connected to the backend yet: everything is kept in the browser of the person using it, and starts empty. Publishing here does not change the public website.

**Do not enter real people's details yet**, such as names, phone numbers or applications of residents.

## Run it

```sh
npm install
npm run dev
```

Open http://localhost:3000/admin.

- **Without a Clerk key**, it opens at once as "Local Developer". This works only with `npm run dev`: a built site without a key keeps the admin closed.
- To work on the content screens there, set `VITE_LOCAL_ROLE=editor` in `.env`. Any role works.
- **With a Clerk key** in `.env`, sign in with Clerk. Locally, use a `pk_test_` key, because Clerk accepts live keys only on the live site.

You are Super Admin of your own browser. Administrators do not see content, so to write or publish, or to try another role, add a person under **Users and roles** with the email address of a second Clerk account, then sign in with it in the same browser.

- **Settings, Delete everything** clears what this browser holds.
- `npm test` checks the workflow and permission rules, with invented data from `tests/sampleData.js`. `npm run lint` checks the code.

## In production

The admin is part of every build. `/admin` asks for a Clerk sign-in, but anyone can create an account, so that does not limit who may open it. Each person sees only what they wrote in their own browser. Before the admin handles real data, the backend must check who is asking and what they may do.

## Where things are

| Folder | What it holds |
| --- | --- |
| `core/` | Rules and data, with no React: content types, workflow, permissions, and the store that stands in for the backend |
| `core/services/` | The only way screens read or change data |
| `shared/` | Pieces every screen uses: list, form field, editor, menu, dialogs, preview |
| `features/` | One folder per area. `Name.jsx` is the view, `useName.js` the logic, `.css` the styles |
| `tests/` | Rule tests |

To add a field to a content type, change `core/contentTypes.js`. The list, editor, validation, review and preview all read from it.

## Home dashboard

Home is made of widgets. Everyone starts with the default of their role, then **Edit dashboard** lets them add, move, resize, hide, set up and remove widgets. **Reset to default** brings the role's dashboard back. People who may change settings edit the defaults under **Default dashboards**, which never replaces a dashboard somebody made.

Layouts are saved in this browser, like everything else here. They follow a person to other devices once the backend has [its addresses](../docs/api-reference.md#home-dashboard).

To add a widget:

1. In `core/dashboard.js`, add it to `WIDGETS` with the permissions it `needs`, and add a function with the same key to `DATA`. Return only what the person may see.
2. In `features/dashboard/registry.js`, give it an icon and a component. `feed()` is enough for a list.
3. Add it to `DEFAULTS` if a role should start with it. Others find it under **Add widget**.

`tests/dashboard.test.js` then tries it with every setting, for every kind of person.

## Rules it follows

- Draft, In review, Approved, Published, Archived. Alerts go live when a second person confirms them.
- Nobody approves their own work. When an item is unpublished, restored or set back to an older version, everyone who wrote it before still counts as a writer.
- People who work in one office only write for that office.
- Editing a published item changes a draft. Visitors keep seeing the published copy until the change is approved and published.
- A person has one role, one office or all offices, extra duties, and custom permissions when the role does not fit.
- Giving administrator access or a sensitive permission needs a second Super Admin. Deleting published content for good needs a second Editor.
- Administrators and Super Admins run the site: people, settings, requests, data and logs. They never see content, pictures or alerts, and the text of the homepage is changed by Editors under **Homepage**, and a custom permission cannot change that.
- The last two Super Admins cannot be paused, removed or given a lower role, because each needs the other to confirm changes.

The second-person rules for alerts, administrators and deletion are proposals and can still change.

## Connecting a real backend

The [API guide](../docs/api.md) explains the steps. The [API reference](../docs/api-reference.md) lists every address the admin needs, with its data, errors and permissions. `npm test` fails when a service function is missing from the reference.

For layout, color and components, see the [admin design guide](../docs/design-system/design-system.md).
