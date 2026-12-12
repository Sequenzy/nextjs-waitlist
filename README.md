# Fieldnote · Next.js waitlist

[Try the interactive demo](https://sequenzy-waitlist-demo.vercel.app)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSequenzy%2Fnextjs-waitlist&env=SEQUENZY_FORM_ID&envDescription=Public%20ID%20of%20your%20published%20Sequenzy%20form&envLink=https%3A%2F%2Fdocs.sequenzy.com%2Fwidgets%2Fsignup-form)

A responsive App Router landing page with an original SVG landscape, a local interactive demo and a [Sequenzy](https://www.sequenzy.com) waitlist. No API key or database is required.

## Make it yours

1. Publish a signup form in Sequenzy under Pages & Forms → Forms. Choose your waitlist audience, explain what visitors are signing up for and configure confirmation and success behavior.
2. Copy the public ID from the [embed snippet](https://docs.sequenzy.com/widgets/signup-form), between `/forms/` and `/embed.js`. Set SEQUENZY_FORM_ID when deploying or in .env.local before building. Never use an API key here.
3. Edit app/page.jsx and app/layout.jsx to change the product name and copy. Customize the illustration and app/style.css. The live form uses the appearance and fields from the form builder.
4. Rebuild when changing form IDs. Visitors load the hosted script directly, including any signed signup tokens and bot checks. JavaScript is required.

With no form ID, submissions stay in the browser and the demo saves nothing. A configured form can create or resubscribe contacts and trigger automations. Use a separate test audience during setup.

## Development

Use Node 22 or newer. Run `npm ci` and `npm run dev`, then open http://localhost:3000. Run `npm run build` for a production build.

Run `npx playwright install chromium`, then `npm test` and `TEST_DEMO=1 npm test`. The tests cover mobile and desktop widths with a mocked embed, loading failure and retry, and the local demo.
