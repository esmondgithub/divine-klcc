# Welcome to your Lovable project

TODO: Document your project here

// steps to export this project into production
// this will generate production files in folder /dist
// zip all the files in dist folder and deploy into CloudFlare

> npm run build

// to run this project for development

> npm run dev

// a command used to start a local web server that serves your application's production-ready files for testing before actual deployment.

> npm run preview

// The primary difference between npx serve -s dist and npm run preview is that npm run preview is a built-in script (commonly in Vite) designed specifically to test your project's local production build, while npx serve -s dist is a general-purpose tool used to serve any static folder.

// The command npx serve -s dist is used to start a local web server that hosts the contents of your dist (distribution) folder, typically to preview how a website will behave in a production environment.

> npx serve -s dist
