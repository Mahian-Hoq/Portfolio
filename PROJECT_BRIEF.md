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
Dark mode first, with a light mode switch. Clean, spacious, thin lines, faint dot grid.
Inspired by the principles of fi.amanillah.com; do not copy its layout details, text or art.

### Dark mode
- Page and hero: #211B1A. Add a visible soft glow at the hero's top left, fading from #916B60 through #60433D.
- Quick facts card: #60433D with #E8D8CE text.
- Full-width RAG band and other cards: #382A28 with #E8D8CE text.
- Featured project: #60433D with #E8D8CE text.
- Main button: #C1A094 with #211B1A text.
- Contact section: #E8D8CE with #211B1A text.

### Light mode
- Page: #E8D8CE.
- Quick facts card and full-width RAG band: #C1A094 with #211B1A text.
- Featured project and contact section: #60433D with #E8D8CE text.
- Main button: #211B1A with #E8D8CE text.
- Other cards use the page color with #C1A094 borders.

Use #916B60 for the hero glow, pipeline line, borders and decorative shapes, not small text. Links and keyboard focus indicators must retain strong contrast on every block.

- Hero, desktop: name and intro left, portrait middle, quick facts and CV right. Phone: name, portrait, facts.
- Soft light from the top-left behind the hero content; the photo remains optional.
- Signature element: subtle animated RAG pipeline (Extract, Chunk, Hybrid search, Agent check, Answer). Respect reduced motion.
- Portrait: background removed, warm tint. Layout must work without it.

## Pages
- Home: hero, featured RAG project, other projects with filters (AI & ML, Software), skills, education, certificates, contact.
- One page per project: video, problem, approach, my role, result, tools, GitHub and live links.

## Content
Headline: Junior AI Engineer, LLM & RAG applications and machine learning.
Quick facts: Dhaka; Focus: RAG and LLM apps; CSE (Data Science); CGPA 3.72/4.00.
Education: B.Sc. CSE (Data Science), Daffodil International University, 2022–2026, final defence completed, result awaited. HSC Science, Notre Dame College, Mymensingh, 2021, GPA 5.00.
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
4. Test and launch: phone, keyboard, contrast, links, page speed. Keep the old site until this passes.
5. Chatbot, after launch.

## Stage 5: "Ask about my work"
- Corner button, starter questions, links to relevant projects.
- Netlify Function calls Groq; key stored in Netlify environment variables.
- BM25 retrieval over the public Markdown content; embeddings later.
- Answers only from that content, otherwise says it does not know and gives the email.
- Limit input length and requests per visitor. No private data.
- Add it as a project with its own video.
