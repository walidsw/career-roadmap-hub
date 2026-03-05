# Deployment & Vercel Prep

The **Career Roadmap Hub** is fully optimized and ready to be deployed on Vercel. 
As requested, it uses **Next.js 15 (App Router)** and relies heavily on **Static Site Generation (SSG)** to ensure sub-second page loads globally.

## Why Vercel?
Vercel is the creator of Next.js and provides the absolute best hosting environment for it. Out of the box, you get Global CDN routing, Image Optimization, and Edge caching for all of our statically generated Roadmap and Blog pages.

## Deployment Steps

1. **Commit your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit for Career Roadmap Hub"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel.com](https://vercel.com/) and sign up / log in with your GitHub account.
   - Click **Add New Project**.
   - Import your newly created GitHub repository (`career_roadmap_hub/webapp`).
   - The framework preset should automatically detect **Next.js**.
   - Make sure the root directory is set to `webapp` if your git repo is at `career_roadmap_hub`. If your git repo is inside `webapp`, leave the root directory empty.

3. **Deploy**
   - Click **Deploy**. Vercel will install dependencies, run `npm run build`, and publish your app.

4. **Add Custom Domain**
   - Once deployed, go to the project's **Settings > Domains**.
   - Enter your custom domain (e.g., `careerroadmaphub.com`).
   - Follow Vercel's instructions to add the necessary A or CNAME records to your DNS provider.

## Post-Deployment Checklist

- [ ] **Google Search Console**: Add your property and submit your `sitemap.xml` (located at `yourdomain.com/sitemap.xml`) to rapidly index your 20 career roadmaps.
- [ ] **Google AdSense**: Add your new custom domain to your AdSense account for approval.
- [ ] **Implement Ad Units**: Replace the placeholder `<divs>` in `src/components/ads/*.tsx` with the actual `<ins>` tags provided by Google AdSense once your account is approved.

## Performance Validation
This app uses `generateStaticParams` to build all Dynamic Roadmaps (`/roadmaps/[slug]`) and Blog posts (`/blog/[slug]`) at **build time**. Because of this, when users visit these pages, they are served a cached HTML file from Vercel's Edge Network instantly.

Run Lighthouse on your Vercel URL to verify the 95+ scores!
