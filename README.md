# Baraa Abu Taima — Graphic Designer

A responsive graphic-design portfolio with Home, Work, About, Skills, Journey, and Contact sections. The administrator page manages projects using Supabase Auth and PostgreSQL row-level security.

The site is static HTML, CSS, and vanilla JavaScript; there is no build step. GitHub Pages can host the public site, while Supabase provides authentication and the project database.

The hero cityscape uses the supplied night skyline photo bundled locally at `imgs/hero-cityscape.jpg`.

## Run locally

Open `index.html` in a browser to preview the portfolio. The project gallery and admin login require a configured Supabase project.

## Set up the database and administrator

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql). If Supabase is already set up, run the updated script again to add the project-management fields and migration settings.
3. In **Authentication → Users**, create your administrator account. Disable public sign-ups in the Supabase Auth provider settings.
4. In **SQL Editor**, grant that account administrator access. Replace the example email with the exact account email:

   ```sql
   insert into public.site_admins (user_id)
   select id
   from auth.users
   where lower(email) = lower('your-admin@example.com')
   on conflict (user_id) do nothing;
   ```

   Verify that the account was added:

   ```sql
   select auth_user.email
   from public.site_admins as site_admin
   join auth.users as auth_user on auth_user.id = site_admin.user_id;
   ```

5. In **Project Settings → API**, copy the project URL and the public anon/publishable key into [`js/supabase-config.js`](./js/supabase-config.js).

   The anon/publishable key is meant to be used in a browser. **Never** put a Supabase `service_role` or secret key in this project or commit one to GitHub. Database row-level security protects unpublished projects and allows writes only to accounts in `site_admins`.

6. In **Authentication → URL Configuration**, set the production site URL and add the portfolio, admin, and `reset-password.html` URLs to the allowed redirect URLs. For local development, also allow `http://localhost:8765/**` and `http://127.0.0.1:8765/**`.
7. Open `admin.html`, enter the administrator email, and choose **Forgot password?** to request a reset email. Open its link and choose a new password on `reset-password.html`. The site must be served over HTTP(S)—opening HTML directly as a `file://` URL will not work. Sign in and import the existing site projects from the dashboard. They remain visible, keep their English and Arabic content, and become editable. The import is safe to retry and does not overwrite existing matching records. New projects can include English and Arabic text, HTTPS media URLs or media files stored under `imgs/portfolio/`, project links, display order, and published/draft status. Projects can be edited, published, unpublished, or deleted.

   Expand **Website content and settings** to manage all page text in English and Arabic, the site name, an optional profile photo for the circular brand mark, hero/about images, contact and social links, and the skills/tools list. Set the profile photo using a secure URL/site path, or select/drop a JPG, PNG, or WebP image up to 5 MB. Clear the profile photo field to restore the default `B` mark. Upload a replacement CV PDF there; it is stored in the public `portfolio-assets` Supabase Storage bucket and replaces the CV link on the site. Re-run the updated schema script to allow image uploads in the existing bucket.

Until Supabase is configured, the public portfolio uses its bundled starter projects. After importing the existing projects from the admin page, the database becomes the source of truth for the Work section.

## Publish on GitHub Pages

1. Push the project files and folders to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Add the final GitHub Pages URL to the Supabase Auth allowed redirect URLs. Keep the Supabase URL and public anon key in `js/supabase-config.js`; do not add a service-role key.

## Content

Add work samples through the admin page; the public Work section only displays projects marked as published. Update the social links and portfolio copy in `index.html` if you want different contact details or wording.
