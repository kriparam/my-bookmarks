# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.ts >> MyBookmarks E2E >> full workflow: browse, add, favorite, search, edit, export, persist
- Location: e2e\app.spec.ts:4:3

# Error details

```
Error: locator.check: Error: strict mode violation: getByLabel('Add to favorites') resolved to 11 elements:
    1) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).first()
    2) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).nth(1)
    3) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).nth(2)
    4) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).nth(3)
    5) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).nth(4)
    6) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka getByRole('button', { name: 'Add to favorites' }).nth(5)
    7) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka locator('div:nth-child(7) > .flex.items-start.gap-3 > .min-w-0 > .flex > .shrink-0')
    8) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka locator('div:nth-child(8) > .flex.items-start.gap-3 > .min-w-0 > .flex > .shrink-0')
    9) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka locator('div:nth-child(9) > .flex.items-start.gap-3 > .min-w-0 > .flex > .shrink-0')
    10) <button aria-pressed="false" aria-label="Add to favorites" class="shrink-0 rounded-md p-1 transition-colors text-zinc-300 hover:text-amber-500 dark:text-zinc-600">…</button> aka locator('div:nth-child(10) > .flex.items-start.gap-3 > .min-w-0 > .flex > .shrink-0')
    ...

Call log:
  - waiting for getByLabel('Add to favorites')

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - complementary [ref=f2e4]:
    - generic [ref=f2e5]:
      - generic [ref=f2e10]:
        - generic [ref=f2e11]: MyBookmarks
        - generic [ref=f2e12]: Personal dashboard
      - navigation [ref=f2e13]:
        - link "Dashboard" [ref=f2e14] [cursor=pointer]:
          - /url: /
        - link "All Bookmarks" [ref=f2e21] [cursor=pointer]:
          - /url: /bookmarks
        - link "Favorites" [ref=f2e25] [cursor=pointer]:
          - /url: /favorites
        - link "Recently Added" [ref=f2e29] [cursor=pointer]:
          - /url: /recent
        - link "Categories" [ref=f2e34] [cursor=pointer]:
          - /url: /categories
        - link "Settings" [ref=f2e41] [cursor=pointer]:
          - /url: /settings
        - generic [ref=f2e46]:
          - generic [ref=f2e47]: Categories
          - generic [ref=f2e48]:
            - link "Job Portals 12" [ref=f2e49] [cursor=pointer]:
              - /url: /categories/cat-job-portals
              - generic [ref=f2e54]: Job Portals
              - generic [ref=f2e55]: "12"
            - link "Remote Jobs 10" [ref=f2e56] [cursor=pointer]:
              - /url: /categories/cat-remote-jobs
              - generic [ref=f2e61]: Remote Jobs
              - generic [ref=f2e62]: "10"
            - link "Freelancing 9" [ref=f2e63] [cursor=pointer]:
              - /url: /categories/cat-freelancing
              - generic [ref=f2e67]: Freelancing
              - generic [ref=f2e68]: "9"
            - link "Social Media & Personal Branding 9" [ref=f2e69] [cursor=pointer]:
              - /url: /categories/cat-social-branding
              - generic [ref=f2e76]: Social Media & Personal Branding
              - generic [ref=f2e77]: "9"
            - link "Developer Platforms 9" [ref=f2e78] [cursor=pointer]:
              - /url: /categories/cat-developer-platforms
              - generic [ref=f2e84]: Developer Platforms
              - generic [ref=f2e85]: "9"
            - link "Developer Communities 8" [ref=f2e86] [cursor=pointer]:
              - /url: /categories/cat-developer-communities
              - generic [ref=f2e91]: Developer Communities
              - generic [ref=f2e92]: "8"
            - link "AI & Machine Learning 10" [ref=f2e93] [cursor=pointer]:
              - /url: /categories/cat-ai-ml
              - generic [ref=f2e106]: AI & Machine Learning
              - generic [ref=f2e107]: "10"
            - link "Coding Practice 9" [ref=f2e108] [cursor=pointer]:
              - /url: /categories/cat-coding-practice
              - generic [ref=f2e116]: Coding Practice
              - generic [ref=f2e117]: "9"
            - link "Startup & Business 7" [ref=f2e118] [cursor=pointer]:
              - /url: /categories/cat-startup-business
              - generic [ref=f2e125]: Startup & Business
              - generic [ref=f2e126]: "7"
            - link "Learning & Courses 9" [ref=f2e127] [cursor=pointer]:
              - /url: /categories/cat-learning-courses
              - generic [ref=f2e132]: Learning & Courses
              - generic [ref=f2e133]: "9"
            - link "Design & Creative Tools 5" [ref=f2e134] [cursor=pointer]:
              - /url: /categories/cat-design-creative
              - generic [ref=f2e142]: Design & Creative Tools
              - generic [ref=f2e143]: "5"
      - button "Collapse sidebar" [ref=f2e145]:
        - generic [ref=f2e149]: Collapse
  - generic [ref=f2e150]:
    - banner [ref=f2e151]:
      - heading "Category" [level=1] [ref=f2e152]
      - button "Search bookmarks" [ref=f2e153]:
        - generic [ref=f2e157]: Search…
        - generic [ref=f2e158]: Ctrl K
      - 'button "Theme: dark. Click to change." [ref=f2e159]'
      - button "Add Bookmark" [ref=f2e162]
    - main [ref=f2e165]:
      - generic [ref=f2e167]:
        - link "All categories" [ref=f2e168] [cursor=pointer]:
          - /url: /categories
        - generic [ref=f2e171]:
          - generic [ref=f2e185]:
            - heading "AI & Machine Learning" [level=2] [ref=f2e186]
            - paragraph [ref=f2e187]: AI tools, model hubs, notebooks, and ML resources
            - paragraph [ref=f2e188]: 10 bookmarks
          - generic [ref=f2e189]:
            - button "Edit" [ref=f2e190]
            - button "Delete" [ref=f2e194]
        - generic [ref=f2e198]:
          - generic [ref=f2e199]:
            - searchbox "Search bookmarks" [ref=f2e201]
            - generic [ref=f2e202]:
              - combobox "Filter by category" [ref=f2e203]:
                - option "All categories"
                - option "Uncategorized"
                - option "Job Portals"
                - option "Remote Jobs"
                - option "Freelancing"
                - option "Social Media & Personal Branding"
                - option "Developer Platforms"
                - option "Developer Communities"
                - option "AI & Machine Learning" [selected]
                - option "Coding Practice"
                - option "Startup & Business"
                - option "Learning & Courses"
                - option "Design & Creative Tools"
              - combobox "Filter by tag" [ref=f2e204]:
                - option "All tags" [selected]
                - option "#accelerator"
                - option "#aggregator"
                - option "#ai"
                - option "#algorithm"
                - option "#algorithms"
                - option "#api"
                - option "#art"
                - option "#atlassian"
                - option "#aws"
                - option "#azure"
                - option "#benchmarks"
                - option "#beta"
                - option "#blogging"
                - option "#bluecollar"
                - option "#bootstrap"
                - option "#certificates"
                - option "#chat"
                - option "#ci"
                - option "#clients"
                - option "#cloud"
                - option "#code"
                - option "#coding"
                - option "#collaboration"
                - option "#community"
                - option "#competitions"
                - option "#competitive"
                - option "#content"
                - option "#courses"
                - option "#data-science"
                - option "#datasets"
                - option "#design"
                - option "#developer"
                - option "#devops"
                - option "#digital-nomad"
                - option "#docs"
                - option "#elite"
                - option "#exercises"
                - option "#experiments"
                - option "#fiverr-alternative"
                - option "#flexible"
                - option "#forums"
                - option "#framework"
                - option "#free"
                - option "#freelance"
                - option "#frontend"
                - option "#gcp"
                - option "#gigs"
                - option "#git"
                - option "#gpu"
                - option "#help"
                - option "#hiring"
                - option "#hosting"
                - option "#ide"
                - option "#independent"
                - option "#india"
                - option "#inference"
                - option "#inspiration"
                - option "#interactive"
                - option "#interview"
                - option "#jamstack"
                - option "#jobs"
                - option "#kata"
                - option "#kits"
                - option "#latin-america"
                - option "#launch"
                - option "#math"
                - option "#memberships"
                - option "#mentorship"
                - option "#meta"
                - option "#microsoft"
                - option "#ml"
                - option "#mlops"
                - option "#models"
                - option "#networking"
                - option "#news"
                - option "#newsletter"
                - option "#notebooks"
                - option "#papers"
                - option "#plugins"
                - option "#portfolio"
                - option "#problems"
                - option "#products"
                - option "#professional"
                - option "#projects"
                - option "#python"
                - option "#qa"
                - option "#remote"
                - option "#research"
                - option "#reviews"
                - option "#salary"
                - option "#sandbox"
                - option "#serverless"
                - option "#skills"
                - option "#social"
                - option "#startup"
                - option "#talent"
                - option "#tech"
                - option "#tests"
                - option "#training"
                - option "#tutorials"
                - option "#ui"
                - option "#university"
                - option "#video"
                - option "#visual"
                - option "#webcontainers"
                - option "#writers"
                - option "#writing"
              - combobox "Sort bookmarks" [ref=f2e205]:
                - option "Name (A–Z)" [selected]
                - option "Name (Z–A)"
                - option "Newest first"
                - option "Oldest first"
                - option "Recently updated"
              - button "★ Favorites" [ref=f2e206]
              - button "Clear all" [ref=f2e207]
          - generic [ref=f2e208]: Showing 10 of 10 bookmarks
        - generic [ref=f2e209]:
          - generic [ref=f2e210]:
            - generic [ref=f2e213]:
              - generic [ref=f2e214]:
                - heading "DeepLearning.AI" [level=3] [ref=f2e215]
                - button "Add to favorites" [ref=f2e216]
              - link "https://www.deeplearning.ai/" [ref=f2e219] [cursor=pointer]:
                - /url: https://www.deeplearning.ai/
            - paragraph [ref=f2e220]: Andrew Ng's AI education platform
            - generic [ref=f2e221]:
              - generic [ref=f2e222]:
                - generic [ref=f2e223]: AI & Machine Learning
                - generic [ref=f2e236]: "#courses"
                - generic [ref=f2e237]: "#ai"
              - generic [ref=f2e238]:
                - link "Open DeepLearning.AI" [ref=f2e239] [cursor=pointer]:
                  - /url: https://www.deeplearning.ai/
                - button "More actions" [ref=f2e245]
          - generic [ref=f2e250]:
            - generic [ref=f2e253]:
              - generic [ref=f2e254]:
                - heading "Google Colab" [level=3] [ref=f2e255]
                - button "Add to favorites" [ref=f2e256]
              - link "https://colab.research.google.com/" [ref=f2e259] [cursor=pointer]:
                - /url: https://colab.research.google.com/
            - paragraph [ref=f2e260]: Free GPU-powered Jupyter notebooks
            - generic [ref=f2e261]:
              - generic [ref=f2e262]:
                - generic [ref=f2e263]: AI & Machine Learning
                - generic [ref=f2e276]: "#notebooks"
                - generic [ref=f2e277]: "#python"
              - generic [ref=f2e278]:
                - link "Open Google Colab" [ref=f2e279] [cursor=pointer]:
                  - /url: https://colab.research.google.com/
                - button "More actions" [ref=f2e285]
          - generic [ref=f2e290]:
            - generic [ref=f2e293]:
              - generic [ref=f2e294]:
                - heading "Hugging Face" [level=3] [ref=f2e295]
                - button "Add to favorites" [ref=f2e296]
              - link "https://huggingface.co/" [ref=f2e299] [cursor=pointer]:
                - /url: https://huggingface.co/
            - paragraph [ref=f2e300]: Model hub and ML community platform
            - generic [ref=f2e301]:
              - generic [ref=f2e302]:
                - generic [ref=f2e303]: AI & Machine Learning
                - generic [ref=f2e316]: "#models"
                - generic [ref=f2e317]: "#ml"
              - generic [ref=f2e318]:
                - link "Open Hugging Face" [ref=f2e319] [cursor=pointer]:
                  - /url: https://huggingface.co/
                - button "More actions" [ref=f2e325]
          - generic [ref=f2e330]:
            - generic [ref=f2e333]:
              - generic [ref=f2e334]:
                - heading "Kaggle" [level=3] [ref=f2e335]
                - button "Add to favorites" [ref=f2e336]
              - link "https://www.kaggle.com/" [ref=f2e339] [cursor=pointer]:
                - /url: https://www.kaggle.com/
            - paragraph [ref=f2e340]: Data science competitions and datasets
            - generic [ref=f2e341]:
              - generic [ref=f2e342]:
                - generic [ref=f2e343]: AI & Machine Learning
                - generic [ref=f2e356]: "#data-science"
                - generic [ref=f2e357]: "#competitions"
              - generic [ref=f2e358]:
                - link "Open Kaggle" [ref=f2e359] [cursor=pointer]:
                  - /url: https://www.kaggle.com/
                - button "More actions" [ref=f2e365]
          - generic [ref=f2e370]:
            - generic [ref=f2e373]:
              - generic [ref=f2e374]:
                - heading "Lightning AI" [level=3] [ref=f2e375]
                - button "Add to favorites" [ref=f2e376]
              - link "https://lightning.ai/" [ref=f2e379] [cursor=pointer]:
                - /url: https://lightning.ai/
            - paragraph [ref=f2e380]: PyTorch Lightning ecosystem and cloud
            - generic [ref=f2e381]:
              - generic [ref=f2e382]:
                - generic [ref=f2e383]: AI & Machine Learning
                - generic [ref=f2e396]: "#training"
                - generic [ref=f2e397]: "#framework"
              - generic [ref=f2e398]:
                - link "Open Lightning AI" [ref=f2e399] [cursor=pointer]:
                  - /url: https://lightning.ai/
                - button "More actions" [ref=f2e405]
          - generic [ref=f2e410]:
            - generic [ref=f2e413]:
              - generic [ref=f2e414]:
                - heading "Modal" [level=3] [ref=f2e415]
                - button "Add to favorites" [ref=f2e416]
              - link "https://modal.com/" [ref=f2e419] [cursor=pointer]:
                - /url: https://modal.com/
            - paragraph [ref=f2e420]: Serverless GPU compute for ML workloads
            - generic [ref=f2e421]:
              - generic [ref=f2e422]:
                - generic [ref=f2e423]: AI & Machine Learning
                - generic [ref=f2e436]: "#serverless"
                - generic [ref=f2e437]: "#gpu"
              - generic [ref=f2e438]:
                - link "Open Modal" [ref=f2e439] [cursor=pointer]:
                  - /url: https://modal.com/
                - button "More actions" [ref=f2e445]
          - generic [ref=f2e450]:
            - generic [ref=f2e453]:
              - generic [ref=f2e454]:
                - heading "OpenML" [level=3] [ref=f2e455]
                - button "Add to favorites" [ref=f2e456]
              - link "https://www.openml.org/" [ref=f2e459] [cursor=pointer]:
                - /url: https://www.openml.org/
            - paragraph [ref=f2e460]: Open platform for sharing ML data and experiments
            - generic [ref=f2e461]:
              - generic [ref=f2e462]:
                - generic [ref=f2e463]: AI & Machine Learning
                - generic [ref=f2e476]: "#datasets"
                - generic [ref=f2e477]: "#benchmarks"
              - generic [ref=f2e478]:
                - link "Open OpenML" [ref=f2e479] [cursor=pointer]:
                  - /url: https://www.openml.org/
                - button "More actions" [ref=f2e485]
          - generic [ref=f2e490]:
            - generic [ref=f2e493]:
              - generic [ref=f2e494]:
                - heading "Papers with Code" [level=3] [ref=f2e495]
                - button "Add to favorites" [ref=f2e496]
              - link "https://paperswithcode.com/" [ref=f2e499] [cursor=pointer]:
                - /url: https://paperswithcode.com/
            - paragraph [ref=f2e500]: ML papers with code implementations
            - generic [ref=f2e501]:
              - generic [ref=f2e502]:
                - generic [ref=f2e503]: AI & Machine Learning
                - generic [ref=f2e516]: "#research"
                - generic [ref=f2e517]: "#papers"
              - generic [ref=f2e518]:
                - link "Open Papers with Code" [ref=f2e519] [cursor=pointer]:
                  - /url: https://paperswithcode.com/
                - button "More actions" [ref=f2e525]
          - generic [ref=f2e530]:
            - generic [ref=f2e533]:
              - generic [ref=f2e534]:
                - heading "Replicate" [level=3] [ref=f2e535]
                - button "Add to favorites" [ref=f2e536]
              - link "https://replicate.com/" [ref=f2e539] [cursor=pointer]:
                - /url: https://replicate.com/
            - paragraph [ref=f2e540]: Run ML models via API
            - generic [ref=f2e541]:
              - generic [ref=f2e542]:
                - generic [ref=f2e543]: AI & Machine Learning
                - generic [ref=f2e556]: "#models"
                - generic [ref=f2e557]: "#inference"
              - generic [ref=f2e558]:
                - link "Open Replicate" [ref=f2e559] [cursor=pointer]:
                  - /url: https://replicate.com/
                - button "More actions" [ref=f2e565]
          - generic [ref=f2e570]:
            - generic [ref=f2e573]:
              - generic [ref=f2e574]:
                - heading "Weights & Biases" [level=3] [ref=f2e575]
                - button "Add to favorites" [ref=f2e576]
              - link "https://wandb.ai/" [ref=f2e579] [cursor=pointer]:
                - /url: https://wandb.ai/
            - paragraph [ref=f2e580]: ML experiment tracking and MLOps platform
            - generic [ref=f2e581]:
              - generic [ref=f2e582]:
                - generic [ref=f2e583]: AI & Machine Learning
                - generic [ref=f2e596]: "#mlops"
                - generic [ref=f2e597]: "#experiments"
              - generic [ref=f2e598]:
                - link "Open Weights & Biases" [ref=f2e599] [cursor=pointer]:
                  - /url: https://wandb.ai/
                - button "More actions" [ref=f2e605]
  - dialog "Add Bookmark" [ref=f2e610]:
    - generic [ref=f2e612]:
      - generic [ref=f2e613]:
        - heading "Add Bookmark" [level=2] [ref=f2e614]
        - button "Close dialog" [ref=f2e615]
      - generic [ref=f2e620]:
        - generic [ref=f2e621]:
          - generic [ref=f2e622]:
            - generic [ref=f2e623]: Platform name
            - textbox "Platform name" [ref=f2e624]:
              - /placeholder: e.g. GitHub
              - text: My Test Tool
          - generic [ref=f2e625]:
            - generic [ref=f2e626]: Website URL
            - textbox "Website URL" [ref=f2e627]:
              - /placeholder: https://example.com
              - text: https://example.com/tool
        - generic [ref=f2e628]:
          - generic [ref=f2e629]:
            - generic [ref=f2e630]: Category
            - combobox "Category" [ref=f2e631]:
              - option "Uncategorized"
              - option "Job Portals" [selected]
              - option "Remote Jobs"
              - option "Freelancing"
              - option "Social Media & Personal Branding"
              - option "Developer Platforms"
              - option "Developer Communities"
              - option "AI & Machine Learning"
              - option "Coding Practice"
              - option "Startup & Business"
              - option "Learning & Courses"
              - option "Design & Creative Tools"
          - generic [ref=f2e632]:
            - generic [ref=f2e633]: Custom icon URL (optional)
            - textbox "Custom icon URL (optional)" [ref=f2e634]:
              - /placeholder: https://…/icon.png
        - generic [ref=f2e635]:
          - generic [ref=f2e636]: Description
          - textbox "Description" [active] [ref=f2e637]:
            - /placeholder: What is this platform used for?
            - text: E2E test bookmark
        - generic [ref=f2e638]:
          - generic [ref=f2e639]: Tags (comma separated)
          - textbox "Tags (comma separated)" [ref=f2e640]:
            - /placeholder: jobs, remote, developer
        - generic [ref=f2e641] [cursor=pointer]:
          - checkbox "Add to favorites" [ref=f2e642]
          - text: Add to favorites
      - generic [ref=f2e643]:
        - button "Cancel" [ref=f2e644]
        - button "Add bookmark" [ref=f2e645]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe("MyBookmarks E2E", () => {
  4  |   test("full workflow: browse, add, favorite, search, edit, export, persist", async ({
  5  |     page,
  6  |   }) => {
  7  |     // Fresh state for deterministic run.
  8  |     await page.goto("/");
  9  |     await page.evaluate(() => localStorage.clear());
  10 |     await page.reload();
  11 | 
  12 |     // 1. Dashboard loads with seeded data.
  13 |     await expect(page.getByText("Total bookmarks")).toBeVisible();
  14 |     await expect(page.getByText("Hugging Face").first()).toBeVisible();
  15 | 
  16 |     // 2. Navigate to AI & Machine Learning category.
  17 |     await page.goto("/categories/cat-ai-ml");
  18 |     await expect(page.getByRole("heading", { name: "AI & Machine Learning" })).toBeVisible();
  19 |     await expect(page.getByText("Hugging Face").first()).toBeVisible();
  20 | 
  21 |     // 3. Open Hugging Face link has secure attributes.
  22 |     const hfLink = page.locator('a[href="https://huggingface.co/"]').first();
  23 |     await expect(hfLink).toHaveAttribute("target", "_blank");
  24 |     await expect(hfLink).toHaveAttribute("rel", /noopener/);
  25 | 
  26 |     // 4. Add a custom bookmark via the modal.
  27 |     await page.getByRole("button", { name: "Add Bookmark" }).first().click();
  28 |     await page.getByLabel("Platform name").fill("My Test Tool");
  29 |     await page.getByLabel("Website URL").fill("https://example.com/tool");
  30 |     await page.getByLabel("Description").fill("E2E test bookmark");
> 31 |     await page.getByLabel("Add to favorites").check();
     |                                               ^ Error: locator.check: Error: strict mode violation: getByLabel('Add to favorites') resolved to 11 elements:
  32 |     await page.getByRole("button", { name: "Add bookmark" }).click();
  33 |     await expect(page.getByText("My Test Tool").first()).toBeVisible();
  34 | 
  35 |     // 5. It should appear in Favorites.
  36 |     await page.goto("/favorites");
  37 |     await expect(page.getByText("My Test Tool").first()).toBeVisible();
  38 | 
  39 |     // 6. Search for it.
  40 |     await page.goto("/bookmarks");
  41 |     await page.getByLabel("Search bookmarks").last().fill("My Test Tool");
  42 |     await expect(page.getByText("My Test Tool").first()).toBeVisible();
  43 |     await expect(page.getByText("Hugging Face")).not.toBeVisible();
  44 | 
  45 |     // 7. Edit its description.
  46 |     await page.getByText("My Test Tool").first().click();
  47 |     // open the card's more menu
  48 |     const card = page.locator('[data-testid="bookmark-card"]', { hasText: "My Test Tool" });
  49 |     await card.getByLabel("More actions").click();
  50 |     await page.getByRole("menuitem", { name: /Edit/ }).or(page.getByText("Edit", { exact: true })).first().click();
  51 |     await page.getByLabel("Description").fill("Updated E2E description");
  52 |     await page.getByRole("button", { name: "Save changes" }).click();
  53 |     await expect(page.getByText("Updated E2E description")).toBeVisible();
  54 | 
  55 |     // 8. Export produces a downloadable backup.
  56 |     await page.goto("/settings");
  57 |     const downloadPromise = page.waitForEvent("download");
  58 |     await page.getByRole("button", { name: "Export backup" }).click();
  59 |     const download = await downloadPromise;
  60 |     expect(download.suggestedFilename()).toContain("mybookmarks-backup");
  61 | 
  62 |     // 9. Refresh — data persists.
  63 |     await page.reload();
  64 |     await page.goto("/bookmarks");
  65 |     await page.getByLabel("Search bookmarks").last().fill("My Test Tool");
  66 |     await expect(page.getByText("My Test Tool").first()).toBeVisible();
  67 |     await expect(page.getByText("Updated E2E description")).toBeVisible();
  68 |   });
  69 | 
  70 |   test("delete bookmark requires confirmation", async ({ page }) => {
  71 |     await page.goto("/");
  72 |     await page.evaluate(() => localStorage.clear());
  73 |     await page.reload();
  74 |     await page.goto("/bookmarks");
  75 | 
  76 |     const card = page.locator('[data-testid="bookmark-card"]', { hasText: "GitHub" }).first();
  77 |     await card.getByLabel("More actions").click();
  78 |     await page.getByText("Delete", { exact: true }).click();
  79 |     await expect(page.getByText("Delete bookmark?")).toBeVisible();
  80 |     await page.getByRole("button", { name: "Delete", exact: true }).click();
  81 |     await expect(card).not.toBeVisible();
  82 |   });
  83 | });
  84 | 
```