# INNOVERSE 2.0 – Certificate Portal

An online certificate distribution platform developed for INNOVERSE 2.0 at Mangalam College of Engineering.

The portal allows participants to search, preview and download their personalized participation certificates using their registered full name and semester.

## Features

- 154 personalized participation certificates.
- Student name and semester-based search.
- High-quality PDF preview and download.
- Responsive black and gold user interface.
- Private cloud storage.
- Temporary signed certificate download URLs.
- Lightweight website deployment.

## Live Website

https://heartfelt-chebakia-a02f34.netlify.app/

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | User interface and styling |
| JavaScript | Search and download functionality |
| Supabase Database | Student records |
| Supabase Storage | PDF certificate storage |
| Netlify Functions | Server-side API |
| Netlify | Website hosting |

## System Architecture

Student → Netlify Website → Netlify Function → Supabase Database → Supabase Storage → Certificate Download

## Environment Variables

Configure the following environment variables in Netlify:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Never expose secret API keys in frontend code or public repositories.

## Deployment

Run the following commands from the project root:

```bash
npx netlify-cli login
npx netlify-cli link
npx netlify-cli deploy --prod --build
```

Select the existing Netlify project and configure the required production environment variables.

## Security and Privacy

- Certificates are stored in a private Supabase storage bucket.
- Secret credentials are managed server-side.
- Download URLs are temporary.
- Original PDF certificates are not included in this repository.
- Name and semester-based search is not identity authentication.

## Institution

Mangalam College of Engineering, Kerala, India.

## Event

INNOVERgit add .
git commit -m "Add project documentation"
git push -u origin main