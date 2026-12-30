# andrei.net

Personal website at https://andrei.net

v6 🤞 Build with Svelte Kit this time

## Location

The homepage location is read at request time from the `LOCATION` environment variable (for example `Barcelona, Spain`). Set it on the Cloudflare Pages project **andrei** under **Settings → Variables and Secrets** for Production and Preview. Leave it unset to hide the location line.

Cloudflare Pages applies environment variable changes on the next deployment, so redeploy after updating `LOCATION`. For local development, copy `.env.example` to `.env` and set `LOCATION` there.
