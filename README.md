# Er. Abhijit C. Potdar: website

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion (scroll build-up) and Zod (form checks).

Live site: https://herambbansod.github.io/AbhijitPotdar_Web/

## See it on your computer

Install Node.js (LTS) from https://nodejs.org, then run this in the project folder and open http://localhost:3000:

```
npm install
npm run dev
```

## Publish a change

Push to `main`. GitHub builds the site and updates the live link by itself (see the Actions tab).

## Pages

Home, services (11 pages), projects (9 pages), process, about and contact.

## Change the content

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, address | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Projects | `src/content/projects.ts` |
| Steps and hero captions | `src/content/stages.ts` |
| Logo | `src/components/logo.tsx` and `src/app/icon.svg` |
| Colours and type | the top of `src/app/globals.css` |

The form sends by WhatsApp when a WhatsApp number is set, by email when only an email is set, and otherwise copies the message for Instagram. It does not store anything.

## Still to do

- Add the email address in `src/content/site.ts`.
- Have Abhijit check the wording. The service, process and project texts were written as a draft.

## Pictures

- `public/images/work`: designs, drawings and site photos from Abhijit's Instagram page. Client names and plot details were cropped out of the drawings. `balcony-house-drawing` was made from `balcony-house-day`.
- `public/images/house`: AI-made pictures of one illustrative house, not a real project.
- `public/images/photos/renovation`: free stock photo from Unsplash (photo-1593012672105-42e6d13af5ac).
- `npm run images` makes the smaller copies used by the site. It runs by itself before `dev` and `build`.
