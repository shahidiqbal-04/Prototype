# Fine Arc Construction: website prototype

A clickable prototype of the new Fine Arc Construction website, with an admin portal, a blog and a material calculator.
It is plain HTML, CSS and JavaScript, so it runs on GitHub Pages with nothing to install.

## Put it online with GitHub Pages

1. Open the repository on GitHub, then **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the link appears at the top of the same page. It looks like `https://YOUR-NAME.github.io/REPOSITORY/`.

To open the admin portal, add `#admin` to the end of the link.

## What works, and what is only a prototype

| Works now | Added in the PHP version |
| --- | --- |
| All pages, animations and the calculator | Real sign-in for staff |
| Adding and editing content in the admin portal | One shared database, so edits reach every visitor |
| Contact form entries appear under Enquiries | Email alerts for new enquiries |

On GitHub Pages, admin changes are saved in the visitor's own browser only. Nobody else sees them.

## Files

| File | Purpose |
| --- | --- |
| `data.js` | Starting content: projects, services, team, blog, contact details |
| `pages.js` | The HTML of every public page |
| `calc.js` | The material calculator |
| `admin.js` | The admin portal |
| `building.js` | The house that builds itself on the home page |
| `store.js` | Loading and saving |
| `main.js` | Page changes, clicks, forms and animation |
| `site.css`, `admin.css` | Styles |

## Colours

The theme is light, with navy blue as the brand colour. Every colour is set at the top of `site.css`. To match the logo's exact navy, change `--brand` there and the `fill` in `img/icon.svg`.

## How the calculator works

Covered area = plot size x percentage covered x floors. Each quantity is the covered area multiplied by a rate that can be changed in the admin portal under **Calculator**.

| Material | Rate per sq ft |
| --- | --- |
| Bricks | 28 |
| Cement | 0.43 bags |
| Steel | 2.7 kg |
| Sand | 1.8 cu ft |
| Crush | 1.25 cu ft |

Houses above 1,700 sq ft use slightly less per square foot, down to 80% at 6,000 sq ft. The range shown is plus or minus 15%.
The rates sit within figures published in Pakistani building guides. A structural engineer should confirm them before launch.

## Plan for the PHP version

Target: the current stable PHP (8.6 in December 2026), MySQL or MariaDB, and no framework, so the code stays easy to follow.
Check that the hosting offers this version. PHP 8.4 or 8.5 also works.

| Prototype | PHP version |
| --- | --- |
| `pages.js` functions | One template per page in `templates/` |
| Lists in `data.js` | Tables: `projects`, `services`, `team`, `reviews`, `posts`, `enquiries` |
| `contact`, `company`, `calc` | One `settings` table |
| Photos | `uploads/` folder, with a `photos` table |
| `#projects`, `#blog` | Clean addresses such as `/projects`, `/blog/article-name` |
| `#admin` | `/admin`, with hashed passwords, sessions and form protection |

`calc.js`, `building.js`, the logo and both style sheets carry over unchanged.

## Photos

Project and team photos come from the current Fine Arc website. Other photos are from Wikimedia Commons under free licences. Their authors are listed on the Photo credits page (`#credits`), which must stay on the site.
