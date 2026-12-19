# Ubaida Portfolio

A single-page portfolio presenting Ubaida, a software developer, to recruiters and hiring managers.

## Language

**Profile content**:
The typed data file (`content/profile.ts`) holding all of Ubaida's text, links and image references. It is the only place content is edited.
_Avoid_: data, config, CMS

**Section**:
One self-contained block of the page (Hero, About, Experience, Projects, Skills, Contact) that renders part of the **Profile content**.
_Avoid_: component (too generic), block, panel

**Placeholder content**:
Realistic stand-in **Profile content** used until Ubaida provides his real content. It must be clearly marked so it never ships by accident.
_Avoid_: dummy data, lorem ipsum
