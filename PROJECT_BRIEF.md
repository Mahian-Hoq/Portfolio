# Portfolio project brief: Mahian Hoq Mozumder

## Goal
A professional portfolio for junior AI engineer applications. Projects and their video explanations come first. Updating a project or CV must be easy.

## Rules for the agent
- Work one stage at a time. Show a short plan, wait for approval, then build.
- Never invent projects, numbers, results, links or testimonials.
- Mark missing content `TODO` in the data files. Never show TODOs or empty links on the site.
- Never put API keys in client code or Git.
- Use current stable versions and check official docs for Astro and Netlify.

## Tech
Astro, plain CSS, minimal JavaScript. Content in Markdown collections (one file per project). GitHub to Netlify deploys.

## Design
Dark mode first, with a light mode switch. Clean, spacious, thin lines, and one fixed dot grid behind the whole scrolling page, including the hero. Several randomly staggered dots gently twinkle; pause them when the tab is hidden.
Inspired by the principles of fi.amanillah.com; do not copy its layout details, text or art.

### Dark mode
- Page: #211B1A, with the shared fixed dot grid. Use one soft spotlight from above the portrait, fading without visible edges.
- Quick facts: transparent list with #E8D8CE text and thin dividers; no enclosing card.
- Other and featured project cards: #382A28 with #E8D8CE text; the featured RAG card may use the same color as other cards.
- Main button: #C1A094 with #211B1A text.
- Contact section: transparent over the shared page background.

### Light mode
- Page: #E8D8CE.
- Quick facts: transparent list with #211B1A text and thin dividers.
- Other and featured project cards use the page color with #C1A094 borders. Contact section stays transparent.
- Main button: #211B1A with #E8D8CE text.

Use #916B60 for the portrait spotlight, borders and decorative shapes, not small text. Links and keyboard focus indicators must retain strong contrast on every block.

- Hero, desktop: greeting and intro left, portrait middle, quick facts right. Phone: greeting, portrait, facts. Place Download CV beneath quick facts as a wide frosted glass icon card with a blur fallback; read its CMS-selected public path and hide it when the path is empty or its file is missing. Read the portrait from its CMS-selected public path and hide it when unavailable. Hover and keyboard focus brighten the button fill and border and move the download icon down slightly; reduced motion disables that movement.
- Heading: “Hi, I'm Mahian Hoq Mozumder.” Below it, show “I'm a” followed by “Junior AI/ML Engineer,” “LLM & RAG Developer” and “Software Engineer” in turn. Hold each about four seconds with a 1.5 second scramble between titles; reserve width to prevent layout shift, keep “I'm a” and the title on one line on desktop and tablet, use pure white with a soft white glow for the changing title in dark mode and #60433D with a subtle glow in light mode, and expose one stable title to screen readers.
- Place a six-cell technology strip directly below the hero, with four cells on phones. Choose unique technologies from Python, LangChain, FastAPI, React, Node.js, MySQL, Supabase, Git, Java, JavaScript, Pandas and Scikit-learn, and show inline SVG logos with their names. Use the OpenJDK logo for Java. Smoothly replace one random cell about every three seconds, including its logo. Pause changes on hover and while the tab is hidden. The portrait rests on the strip's top line on desktop.
- Draw the fixed dot grid on one canvas behind the page content. Random grid dots fade down and back at their original positions and size; do not add separate sparkle dots or brighten dots above the base grid. Reduced motion keeps the grid still.
- Project cards are wholly clickable, with separate GitHub and live links. Give each a colored top edge, slight hover lift and matching keyboard-focus feedback; let tool tags react to the card. Keep featured RAG close in color to other cards.
- Give Skills, Education and Certificates a matching subtle hover lift and lit border. Add thin dividers and subtle framed side lines with cross marks; hide the side frames on phones.
- Reduced motion turns off title scrambling, grid-dot fading, technology cycling and hover lift.
- Portrait: background removed, warm tint. Layout must work without it.

## Pages
- Home: hero, featured RAG project, other projects with filters (AI & ML, Software), skills, education, certificates, contact.
- One page per project: video, problem, approach, my role, result, tools, GitHub and live links.
- Blog header link is always visible. The blog index uses editable CMS heading and intro text and shows a friendly â€œNo posts yetâ€ state when there are no published posts. Render only published posts in the index and generate routes only for published posts.

## Stage 4: Pages CMS and blog
- Configure Pages CMS with a root `.pages.yml` for projects, profile, skills, education, certificates and blog post editing.
- Keep project records in Markdown. Pages CMS can create, edit and delete them. Editing an existing title must not rename its file or change its project URL; new project filenames are generated from the title and create their own static detail pages. Preserve all project front matter and Markdown body fields in the CMS form. Fields include title/summary, problem, approach, role, result, tools, YouTube, GitHub, live and LinkedIn links, project image and alt text, category, featured and order. All links are optional. Project detail pages show tools and any saved links.
- YouTube project embeds use youtube-nocookie.com with controls. Autoplay is muted and disabled when reduced motion is preferred.
- Store profile, skills, education and certificate data in editable JSON files. The profile includes the name, greeting, intro, role titles and timing, quick fact labels and values, social links, footer location, technology strip pool and cycle timing. Skills are ordered group objects with ordered editable skill lists; groups and individual skills can be added, edited, deleted and reordered.
- Restrict technology choices to the supported inline-logo set: Python, LangChain, FastAPI, React, Node.js, MySQL, Supabase, Git, Java (OpenJDK logo), JavaScript, Pandas and Scikit-learn. Keep at least seven selected so the six-cell desktop/four-cell phone strip can rotate to a technology that is not showing.
- Project and blog cover uploads, portrait uploads and public CV uploads are CMS image/file fields. Save selected public paths in Markdown or profile JSON and have the site read those paths; do not rely on fixed upload filenames. Hide the portrait or CV when its selected file is missing.
- Blog posts use Markdown and have an explicit `draft` or `published` status. New posts default to draft. Drafts are excluded from the public list and static routes. Blog cards are whole-card links and show an optional cover image, title, description, date, derived reading time and optional tags without gaps when optional fields are absent. Post pages show the cover when present, date, reading time, readable text width, a â€œBack to Project Storiesâ€ link and an optional CMS-selected related project link that is omitted if its project is missing.
- Blog page heading and intro are editable in Pages CMS. Blog posts can have optional tags and a related project ID.
- If projects, skill groups, education or certificates are deleted, omit empty visual sections or columns and keep the build valid.
- Use Pages CMS's existing GitHub workflow. Do not add custom login, tokens, or base64 file storage. Keep the site static with no server adapter.
- Preserve every existing content field in the CMS forms so edits do not drop data. Do not expose TODO text in rendered pages.

## Content
Headline: Junior AI Engineer, LLM & RAG applications and machine learning.
Quick facts: Dhaka; Focus: RAG and LLM apps; SWE (Data Science); CGPA 3.72/4.00.
Education: B.Sc. SWE (Data Science), Daffodil International University, 2022–2026, final defence completed, result awaited. HSC Science, Notre Dame College, Mymensingh, 2021, GPA 5.00.
Contact: mahianhoque25@gmail.com, github.com/Mahian-Hoq, linkedin.com/in/mahian-hoq-111975265
CV: public/cv.pdf, a public version without the phone number.
Certificates: AWS Academy ML Foundations (Aug 2025); HackerRank Problem Solving Basic (Feb 2025), Python Basic (Aug 2023).
Skills: Python, JavaScript, Java, SQL; regression, trees, Random Forest, XGBoost, SVM, KNN, Naive Bayes, clustering, PCA; feature engineering, cross-validation, tuning; Pandas, NumPy, Matplotlib, Seaborn; RAG, FAISS, BM25, RRF, embeddings, LangChain, Groq API, tool calling; React, Node.js, FastAPI, MySQL, Supabase, Git.

Projects:
1. Agentic RAG Document Q&A (featured): thesis documents, PyMuPDF, 516 chunks with hierarchical metadata, FAISS + BM25 with RRF, LLM agent answers, refines or expands context. Python, LangChain, Sentence Transformers, Groq.
2. VibeVerse Studio: live e-commerce for a real business. React, Node.js, Supabase, Cloudinary; GitHub Copilot used as aid. https://vibeverse.studio
3. Waste detection thesis: object detection in outdoor scenes; defended; manuscript in preparation. Confirm with supervisor what can be public.
4. Loan approval prediction: EDA, GridSearchCV, XGBoost best on F1. Python, Scikit-learn.
5. DIU Smart Transport: role dashboards, automated fares and tickets. Java, MySQL.
6. Secure Vault: Fernet file encryption with user accounts. Python, Tkinter.
7. ML algorithms from scratch: Decision Trees, SVM, KNN in NumPy.
8. Titanic and Heart Disease EDA: Pandas, Matplotlib, Seaborn.

## Stages
1. Setup, content files, structure.
2. Design and responsive layout.
3. Project pages and YouTube embeds.
4. Pages CMS editing and blog.
5. Test and launch: phone, keyboard, contrast, links, page speed. Keep the old site until this passes.
6. Chatbot, after launch.

## Stage 6: "Ask about my work"
- Corner button, starter questions, links to relevant projects.
- Netlify Function calls Groq; key stored in Netlify environment variables.
- BM25 retrieval over the public Markdown content; embeddings later.
- Answers only from that content, otherwise says it does not know and gives the email.
- Limit input length and requests per visitor. No private data.
- Add it as a project with its own video.
