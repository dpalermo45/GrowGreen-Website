# Service-area photo requests (Dec 2026 expansion)

The 16 new community pages currently reuse the shared stock lawn-care photos (`src/data/service-area-images.ts`). Nothing is broken without new photos; real local photos just make the pages stronger.

## How many photos

| Level | Count | What you get |
| --- | --- | --- |
| Minimum | **16** (1 per page) | Every new page has its own primary photo instead of a reused stock one |
| Recommended | **32** (2 per page) | One lawn/property photo + one crew/truck-at-work photo per page (matches the pages that already have a gallery) |
| Ideal | **48** (3 per page) | Adds a bed/tree/detail shot for pages where that service matters |

If you only have time for a few, prioritize the highest-traffic communities first: **Reserve, Destrehan, Galvez, Greenwell Springs, Harahan, Oak Grove**.

## The 16 pages

| Slug | Community | Parish | Shot that fits the page |
| --- | --- | --- | --- |
| `reserve` | Reserve | St. John the Baptist | Lawn recovering with new sod or thin turf; flower bed |
| `destrehan` | Destrehan | St. Charles | Shaded lawn under oaks; shrub/flower beds |
| `lemannville` | Lemannville | Ascension | Large front lawn with live oaks |
| `palo-alto` | Palo Alto | Ascension | Open rural lawn; fire ant or ditch-edge weeds |
| `harahan` | Harahan | Jefferson | Small front lawn, brick home, sidewalk edge |
| `galvez` | Galvez | Ascension | Newer-subdivision lawn with sod |
| `oak-grove` | Oak Grove | Ascension | Winter/spring lawn; burweed if you have it |
| `greenwell-springs` | Greenwell Springs | East Baton Rouge | Lawn with pine shade |
| `colyell` | Colyell | Livingston | Low or wet spot; aeration work |
| `verdun` | Verdun | Livingston | Large country lawn with fence or barn |
| `holden` | Holden | Livingston | Flower beds and trees by a lawn |
| `springville` | Springville | Livingston | Core aeration plugs |
| `frost` | Frost | Livingston | Lawn insect or fungus patch with a technician scouting |
| `bedico` | Bedico | Tangipahoa | Wooded-edge lawn; soil sample being taken |
| `wadesboro` | Wadesboro | Tangipahoa | New sod / cleared lot |
| `coburn` | Coburn | Tangipahoa | Fire ant treatment or backyard with tree line |

You do not have to shoot in each town. Any real Grow Green photo that fits the shot description works. Page captions say the lawn care **serves** the community, not that the photo was taken there, and image `alt` text only describes what is visible.

## Photo specs

- Landscape or portrait both work; landscape 1600 px or wider is ideal. Phone photos are fine.
- No customer faces, license plates, or house numbers. Technicians in Grow Green gear are fine.
- Do not edit in before/after claims. Real photos only.

## Hand-off (what to send me)

Name files by slug and number, for example `reserve-1.jpg`, `reserve-2.jpg`, `palo-alto-1.jpg`. Put them in one folder and either drop that folder in the chat or give me the path. Then:

```bash
node scripts/process-local-service-area-photos.mjs "C:/path/to/folder"
```

The script writes optimized `.webp` files to `public/images/service-areas/local/` and prints the entries to paste into `src/data/service-area-local-photos.ts` (I will write the `alt` text from what is visible). Cities with entries there automatically replace their stock photos; everything else is unchanged.

## Status (2026-12-16)

Delivered: 34 photos - 2 per page, 3 for Harahan and Holden. All 16 pages now use real photos. Remaining optional adds: crew/truck-at-work or bed/tree detail shots to reach 3 per page. One photo was skipped because a house number was visible.
