# Kitchen

Kitchen keeps track of the food in your fridge, freezer and pantry, and when each package expires.
It's a Home Assistant integration, so your inventory shows up where the rest of your home already
is: in to-do lists, the calendar, Assist and your dashboards.

> Kitchen is at an early stage. It installs, but it doesn't track anything yet.
> See the [PRD](docs/prd.md) and the [design](docs/design.md) for where it's going.

## Install

1. In HACS, open the menu, choose **Custom repositories**, and add
   `https://github.com/kacperkwapisz/kitchen` as an **Integration**.
2. Install **Kitchen** and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and choose **Kitchen**.

## Development

Requires [uv](https://docs.astral.sh/uv/).

```sh
uv sync
git config core.hooksPath .githooks   # runs lint and tests before each push
uv run pytest
```

## Licence

[GPL-3.0](LICENSE)
