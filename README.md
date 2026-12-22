# Three Mats, phase 1

Plain HTML, CSS and JavaScript. No framework and no build step.
Open `index.html` in a browser. You need internet to see the photos.

## Pages

`index`, `karate`, `kung-fu`, `mma`, `kids`, `timetable`, `fees`, `about` (with coaches), `gallery`, `contact`

## What to edit

| You want to change | Open this file |
|---|---|
| WhatsApp number, fees, class times | `js/settings.js` |
| Text or photos on a page | that page, for example `karate.html` |
| Colours, font, spacing | top of `css/style.css` |
| Academy name, address, phone | search and replace in all HTML files |
| Coaches | `about.html`, the "Your coaches" section |

The number of classes a week (18) is typed in `index.html`. Update it when you change the timetable.
The header and footer are the same on every page, so change them on every page.

`js/main.js` has one function for each feature, and starts them all at the bottom.

## Photos

The photos are linked from Unsplash and are free to use on a website. Before you go live it is better to host them yourself:

1. Open the photo link from the page, save the photo into `images/`.
2. Change the `src` to your file, for example `images/karate.jpg`. Remove `srcset` if the tag has one.

Use your own academy photos when you have them, most of all for coaches and students.

## Put it on GoDaddy

Upload everything in this folder to `public_html`, including the hidden `.htaccess` file. Turn on SSL.

## Phase 2, when you need dynamic features

GoDaddy runs PHP and MySQL. Add an `api` folder with PHP files for enquiries, timetable, fees and payments.
Then load the data with `fetch()` in place of the values in `settings.js`. The pages and styles stay the same.

Font: Archivo, SIL Open Font License (`fonts/OFL.txt`).
