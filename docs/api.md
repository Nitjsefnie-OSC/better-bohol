# API guide

This guide explains how the website gets its information, in plain words. You do not need to know the project first.

Looking for an exact address, field or error? See the [API reference](api-reference.md).

1. [The big picture](#1-the-big-picture)
2. [What works today](#2-what-works-today)
3. [Try it on your computer](#3-try-it-on-your-computer)
4. [Show information on a page](#4-show-information-on-a-page)
5. [Connect the dashboard](#5-connect-the-dashboard)
6. [When something goes wrong](#6-when-something-goes-wrong)

## 1. The big picture

The project has two parts, each in its own repository:

| Part | What it does | Repository |
| --- | --- | --- |
| **Website** (front end) | What people see: pages, buttons and forms | better-bohol, this one |
| **Backend** | Keeps the information and checks who may change it | [better-bohol-backend](https://github.com/betterbohol/better-bohol-backend) |

The website asks the backend for information through an **API**: a list of web addresses that answer with data instead of pages.

```mermaid
flowchart LR
  A[Visitor opens a page] --> B[Website asks /api/weather]
  B --> C[Backend gets the answer]
  C --> D[Website shows it]
```

For example, the website asks for `/api/weather` and the backend answers:

```json
{ "temperature": 29, "code": 3, "isDay": true }
```

The website turns that into "29°C Cloudy".

### Words used here

| Word | Meaning |
| --- | --- |
| **Address** (endpoint) | One thing you can ask the API, such as `/api/news` |
| **GET** | Ask for information |
| **POST** | Send something new, or ask for an action such as "approve" |
| **PATCH** | Change part of something |
| **DELETE** | Remove something |
| **JSON** | The text format of the answers, as in the example above |
| **Clerk** | The service that signs people in |
| **Token** | A short-lived pass from Clerk that proves who is asking |

## 2. What works today

| Part of the site | Works? | Why |
| --- | --- | --- |
| Weather | ✅ Yes | The backend answers `/api/weather` |
| Signing in | ✅ Built | Clerk signs people in, and `/api/me` says who they are |
| News | ⏳ Waiting | The pages are ready, but the backend has no news address yet |
| Dashboard | ⏳ Waiting | The screens work, but save only in your own browser |

> [!IMPORTANT]
> Publishing in the dashboard does not change the public website yet. Do not enter real people's details there.

## 3. Try it on your computer

You need both repositories, and a terminal window for each.

1. **Start the backend.** In the `better-bohol-backend` folder:

   ```bash
   npm install
   npm run dev
   ```

2. **Check it.** Open <http://localhost:4000/api/weather>. You should see the weather as JSON.
3. **Start the website.** In the `better-bohol` folder, in the second terminal:

   ```bash
   npm install
   npm run dev
   ```

4. **Open <http://localhost:3000>.** The weather in the header now comes from your own backend.

You can see every live address, and try it, at <http://localhost:4000/api/docs>.

You never write the backend's full address in the code. Ask for `/api/…`, and the website sends it to the right place, both on your computer and on the live site.

## 4. Show information on a page

Use `useApi`. It asks for the information and tells you how it is going:

```jsx
import { useApi } from '../useApi.js'

export default function NewsTitles() {
  const { data, code, loading, retry } = useApi('/api/news')

  if (loading) return <p role="status">Loading news…</p>
  if (code) return <button type="button" onClick={retry}>Try again</button>
  return <ul>{data.items.map(item => <li key={item.slug}>{item.title}</li>)}</ul>
}
```

Always handle all three cases:

| You get | It means | Show |
| --- | --- | --- |
| `loading` | The answer is on its way | A loading message |
| `code` | It failed, for example with 404 | What happened, and a way to try again |
| `data` | It worked | The information |

For this example to work, the backend must answer `/api/news` like this:

```json
{
  "items": [
    {
      "slug": "market-day",
      "title": "Market day moves to Saturday",
      "summary": "The weekly fair has a new day.",
      "published_at": "2026-12-29T04:00:00.000Z"
    }
  ]
}
```

That is all the News page needs. The real page is in [NewsList.jsx](../src/components/NewsList.jsx).

## 5. Connect the dashboard

Every button in the dashboard calls a small function, such as `approve`. Today that function saves in the browser. To connect it, make it ask the API instead.

```mermaid
flowchart LR
  A[Approve button] --> B["approve()"]
  B -- today --> C[This browser]
  B -. later .-> D[API]
```

The functions are in [admin/core/services/](../admin/core/services/). The [reference](api-reference.md#admin-addresses) gives the address for each one.

### Step 1: Build the address in the backend

Pick one from the reference, such as `POST /api/admin/content/:id/approve`. The backend must check that the person is signed in **and** allowed to do it. Hiding a button on the website protects nothing.

### Step 2: Add a helper, once

Create `admin/core/api.js`. It adds the token, and turns errors into messages the screens can show:

```js
import { ServiceError } from './db.js'

let getToken = async () => null
export const useTokensFrom = source => { getToken = source } // Give it Clerk's getToken in ClerkGate.jsx.

export async function api(method, path, body) {
  let response
  try {
    const token = await getToken()
    response = await fetch(`/api/admin${path}`, {
      method,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new ServiceError('You are offline. Your text is kept on this device. Try again when the signal is back.', 'offline')
  }
  if (response.status === 204) return null
  const answer = await response.json().catch(() => ({}))
  if (!response.ok) throw new ServiceError(answer.error || 'Something went wrong. Try again.', answer.code, answer.fields)
  return answer.item ?? answer.items
}
```

### Step 3: Change the function

Keep its name and what it returns, and the buttons keep working:

```js
export const approve = async id => {
  const record = await api('POST', `/content/${id}/approve`)
  notify() // Tells the open screens to load again.
  return record
}
```

A few screens read the browser's copy directly and need a little more work. They are [listed in the reference](api-reference.md#screens-to-change).

### Step 4: Do the rest in this order

- [ ] **Account:** who is signed in, and their role
- [ ] **Content:** news, services, offices, events, documents and alerts
- [ ] **Pictures**
- [ ] **People and settings**
- [ ] **Home dashboard:** [layouts and widgets](api-reference.md#home-dashboard). Until then a layout stays in one browser and does not follow the person to another device.
- [ ] **Outside data and town portals**
- [ ] **Reports and applications:** last, because they hold residents' personal details

### Before real information is saved

- [ ] The backend checks [every rule](api-reference.md#rules-the-server-must-check) itself
- [ ] New accounts start with **no** staff access. Today everyone is Super Admin of their own browser.
- [ ] Scheduled publishing runs on the server. Today it runs only while the dashboard is open.
- [ ] The Privacy and Cookie policies say what is saved

## 6. When something goes wrong

| You see | Usually means | Try |
| --- | --- | --- |
| **401** | You are not signed in, or the website and backend use keys of different Clerk applications | Sign in again, and compare the keys in both `.env` files |
| **403** | You are signed in, but not allowed | Check the person's role |
| **404** on `/api/…` | The backend has no such address yet | Look for it in the [reference](api-reference.md). Is it still planned? |
| **409** | Someone else saved first, or it is not possible now | Load the page again |
| **500** or **502** on your computer | The backend is not running, or it crashed | Look at the backend's terminal |
| **503** | The backend is missing a setting, such as its Clerk keys or database | Check the backend's `.env` file |

Still stuck? [Open an issue](https://github.com/betterbohol/better-bohol/issues/new/choose), or write to [developers@betterbohol.org](mailto:developers@betterbohol.org). Never include keys, tokens or passwords.
