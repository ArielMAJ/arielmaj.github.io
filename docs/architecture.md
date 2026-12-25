# Architecture

In the levels of the [C4 model](https://c4model.com). A change that makes one of these diagrams wrong also changes the
diagram, in the same pull request.

## 1. Context

```mermaid
flowchart LR
    visitor(["Visitor"])
    site["Portfolio<br/><i>Next.js, on Vercel</i>"]
    email["The visitor's email app"]
    demos["Projects<br/><i>Finances Manager, gh-viz, EdgeSimPy</i>"]
    visitor -->|"reads, in one of three languages"| site
    site -->|"hands over the contact message"| email
    site -->|"links to"| demos
```

There is no server of ours, database or login. What the visitor writes in the contact form never gets to us through the
site: it opens as a message in their own email app.

## 2. Components

```mermaid
flowchart TD
    route["Pages<br/><i>src/app/[locale]</i>"] --> sections["Sections<br/><i>src/components/Sections</i>"]
    sections --> messages["Texts<br/><i>src/messages, one file per language</i>"]
    sections --> content["What doesn't change with the language<br/><i>src/data</i>"]
    route --> i18n["Choice of language<br/><i>src/i18n</i>"]
    i18n --> messages
    route --> theme["Light and dark modes<br/><i>ThemeProvider</i>"]
```

## 3. From a change to production

```mermaid
flowchart LR
    branch["Branch"] -->|pull request| dev
    dev --> release["release/x.y.z"]
    release -->|"pull request, preview"| main
    main --> vercel["Vercel"]
    main --> tag["Tag and GitHub release"]
```
