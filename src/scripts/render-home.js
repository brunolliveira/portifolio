const ICON_SPRITE = "../public/assets/icons/sprite.svg";

export function renderHome({ profile, projects, skills }) {
  renderDocumentMeta(profile);
  renderBrand(profile);
  renderHero(profile);
  renderProjects(profile, projects);
  renderAbout(profile);
  renderSkills(skills);
  renderPrivateProjects(projects.private);
  renderContact(profile);
  renderFooter(profile);
  showAppStatus("");
}

export function showAppStatus(message) {
  const statusNode = document.querySelector("[data-app-status]");

  if (!statusNode) {
    return;
  }

  if (message) {
    statusNode.hidden = false;
    statusNode.textContent = message;
  } else {
    statusNode.hidden = true;
    statusNode.textContent = "";
  }
}

function renderDocumentMeta(profile) {
  document.title = `Portfolio | ${profile.name}`;

  const description = document.querySelector('meta[name="description"]');

  if (description) {
    description.setAttribute("content", profile.summary);
  }
}

function renderBrand(profile) {
  setTextAll("[data-profile-name]", profile.name);
  setText("[data-location]", profile.location);
  setText("[data-footer-year]", String(profile.footerYear ?? new Date().getFullYear()));
}

function renderHero(profile) {
  setText("[data-headline]", profile.headline);
  setText("[data-subheadline]", `| ${profile.subheadline}`);
  setText("[data-summary]", profile.summary);

  const heroMeta = document.querySelector("[data-hero-meta]");

  if (heroMeta) {
    heroMeta.hidden = !profile.location;
  }

  const avatar = document.querySelector("[data-avatar]");

  if (avatar && profile.avatarAsset) {
    avatar.src = profile.avatarAsset;
    avatar.alt = `Retrato ilustrativo de ${profile.name}`;
  }

  renderActionLinks(document.querySelector("[data-hero-actions]"), getHeroActions(profile));
}

function renderProjects(profile, projects) {
  const githubLink = document.querySelector("[data-github-link]");

  if (githubLink) {
    const githubUrl = profile.socialLinks?.github;

    if (githubUrl) {
      githubLink.hidden = false;
      githubLink.href = githubUrl;
    } else {
      githubLink.hidden = true;
    }
  }

  const projectsRoot = document.querySelector("[data-featured-projects]");
  const projectTemplate = getTemplate("project-card-template");
  const inlineLinkTemplate = getTemplate("inline-link-template");

  clearNode(projectsRoot);

  projects.featured.forEach((project) => {
    const projectCard = projectTemplate.cloneNode(true);
    const image = projectCard.querySelector("[data-project-image]");

    image.src = project.image;
    image.alt = project.alt;

    setTextIn(projectCard, "[data-project-title]", project.title);
    setTextIn(projectCard, "[data-project-description]", project.description);
    setTextIn(projectCard, "[data-project-technologies]", project.technologies.join(", "));
    setTextIn(projectCard, "[data-project-learnings]", project.learnings.join(", "));

    const projectLinks = projectCard.querySelector("[data-project-links]");

    createInlineLink(
      inlineLinkTemplate,
      projectLinks,
      "Ver repositorio",
      project.repositoryUrl,
      true
    );

    if (project.demoUrl) {
      createInlineLink(inlineLinkTemplate, projectLinks, "Ver demo", project.demoUrl, true);
    }

    projectsRoot.append(projectCard);
  });
}

function renderAbout(profile) {
  const paragraphsRoot = document.querySelector("[data-about-paragraphs]");
  const paragraphTemplate = getTemplate("paragraph-template");

  clearNode(paragraphsRoot);

  profile.aboutParagraphs.forEach((paragraph) => {
    const paragraphNode = paragraphTemplate.cloneNode(true);
    setTextIn(paragraphNode, "[data-paragraph]", paragraph);
    paragraphsRoot.append(paragraphNode);
  });

  const highlightsRoot = document.querySelector("[data-highlights]");
  const highlightTemplate = getTemplate("highlight-item-template");

  clearNode(highlightsRoot);

  profile.highlights.forEach((highlight) => {
    const highlightNode = highlightTemplate.cloneNode(true);
    setTextIn(highlightNode, "[data-highlight-title]", highlight.title);
    setTextIn(highlightNode, "[data-highlight-description]", highlight.description);
    setIcon(highlightNode.querySelector("[data-icon-use]"), highlight.icon);
    highlightsRoot.append(highlightNode);
  });
}

function renderSkills(skills) {
  const skillsRoot = document.querySelector("[data-skills-groups]");
  const skillTemplate = getTemplate("skill-group-template");

  clearNode(skillsRoot);

  skills.groups.forEach((group) => {
    const skillNode = skillTemplate.cloneNode(true);
    setTextIn(skillNode, "[data-skill-title]", group.title);

    const iconsRoot = skillNode.querySelector("[data-skill-icons]");

    group.displayIcons.forEach((iconId) => {
      iconsRoot.append(createIconBadge(iconId));
    });

    const itemsRoot = skillNode.querySelector("[data-skill-items]");

    group.items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      itemsRoot.append(listItem);
    });

    skillsRoot.append(skillNode);
  });
}

function renderPrivateProjects(privateProjects) {
  const privateRoot = document.querySelector("[data-private-projects]");
  const privateTemplate = getTemplate("private-project-template");

  clearNode(privateRoot);

  privateProjects.forEach((project) => {
    const privateNode = privateTemplate.cloneNode(true);
    setTextIn(privateNode, "[data-private-title]", project.title);
    setTextIn(privateNode, "[data-private-stack]", `Stack: ${project.stack.join(", ")}`);
    setTextIn(privateNode, "[data-private-status]", project.status);
    setIcon(privateNode.querySelector("[data-icon-use]"), project.icon);
    privateRoot.append(privateNode);
  });
}

function renderContact(profile) {
  setText("[data-contact-intro]", profile.contactIntro);

  const actionsRoot = document.querySelector("[data-contact-actions]");

  renderActionLinks(actionsRoot, getContactActions(profile));
  actionsRoot.append(createCopyButton(profile.email));
}

function renderFooter(profile) {
  const footerRoot = document.querySelector("[data-footer-links]");
  const footerTemplate = getTemplate("footer-link-template");

  clearNode(footerRoot);

  getFooterLinks(profile).forEach((linkData) => {
    const linkNode = footerTemplate.cloneNode(true);
    const anchor = linkNode.querySelector("[data-footer-link]");

    anchor.textContent = linkData.label;
    anchor.href = linkData.href;

    if (linkData.external) {
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
    }

    footerRoot.append(linkNode);
  });
}

function getHeroActions(profile) {
  return [
    {
      label: "GitHub",
      href: profile.socialLinks?.github,
      icon: "github",
      variant: "primary",
      external: true
    },
    {
      label: "LinkedIn",
      href: profile.socialLinks?.linkedin,
      icon: "linkedin",
      variant: "secondary",
      external: true
    },
    {
      label: "E-mail",
      href: profile.email ? `mailto:${profile.email}` : "",
      icon: "mail",
      variant: "secondary"
    },
    {
      label: "Baixar CV",
      href: profile.resumeUrl,
      icon: "download",
      variant: "secondary",
      download: true
    }
  ].filter((item) => item.href);
}

function getContactActions(profile) {
  return [
    {
      label: profile.email,
      href: profile.email ? `mailto:${profile.email}` : "",
      icon: "mail",
      variant: "secondary"
    },
    {
      label: `/${extractHandle(profile.socialLinks?.linkedin, "seuperfil")}`,
      href: profile.socialLinks?.linkedin,
      icon: "linkedin",
      variant: "secondary",
      external: true
    },
    {
      label: `/${extractHandle(profile.socialLinks?.github, "seuusuario")}`,
      href: profile.socialLinks?.github,
      icon: "github",
      variant: "secondary",
      external: true
    }
  ].filter((item) => item.href);
}

function getFooterLinks(profile) {
  return [
    {
      label: "GitHub",
      href: profile.socialLinks?.github,
      external: true
    },
    {
      label: "LinkedIn",
      href: profile.socialLinks?.linkedin,
      external: true
    },
    {
      label: "E-mail",
      href: profile.email ? `mailto:${profile.email}` : "",
      external: false
    }
  ].filter((item) => item.href);
}

function renderActionLinks(root, actions) {
  const actionTemplate = getTemplate("action-link-template");

  clearNode(root);

  actions.forEach((action) => {
    const actionNode = actionTemplate.cloneNode(true);
    const anchor = actionNode.querySelector("[data-action-link]");

    anchor.href = action.href;
    anchor.classList.add(`button--${action.variant}`);

    if (action.external) {
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
    }

    if (action.download) {
      anchor.setAttribute("download", "");
    }

    setTextIn(actionNode, "[data-action-label]", action.label);
    setIcon(actionNode.querySelector("[data-icon-use]"), action.icon);
    root.append(actionNode);
  });
}

function createInlineLink(template, root, label, href, external = false) {
  if (!href) {
    return;
  }

  const linkNode = template.cloneNode(true);
  const anchor = linkNode.querySelector("[data-inline-link]");

  anchor.href = href;
  setTextIn(linkNode, "[data-inline-label]", label);

  if (external) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }

  root.append(linkNode);
}

function createCopyButton(email) {
  const button = document.createElement("button");
  button.className = "button button--primary";
  button.type = "button";
  button.setAttribute("data-copy-email", "");
  button.setAttribute("data-email", email);
  button.setAttribute("aria-describedby", "copy-feedback");

  const iconWrapper = document.createElement("span");
  iconWrapper.className = "button__icon";
  iconWrapper.setAttribute("aria-hidden", "true");
  iconWrapper.append(createSvgIcon("copy", "icon icon--sm"));

  const label = document.createElement("span");
  label.textContent = "Copiar e-mail";
  label.setAttribute("data-copy-email-label", "");
  label.dataset.defaultLabel = "Copiar e-mail";

  button.append(iconWrapper, label);

  return button;
}

function createIconBadge(iconId) {
  const badge = document.createElement("span");
  badge.className = "skill-group__icon-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.append(createSvgIcon(iconId, "icon icon--sm"));
  return badge;
}

function createSvgIcon(iconId, className = "icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", "0 0 24 24");

  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  setIcon(use, iconId);
  svg.append(use);

  return svg;
}

function setText(selector, value) {
  const node = document.querySelector(selector);

  if (node) {
    node.textContent = value ?? "";
  }
}

function setTextAll(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value ?? "";
  });
}

function setTextIn(root, selector, value) {
  const node = root.querySelector(selector);

  if (node) {
    node.textContent = value ?? "";
  }
}

function setIcon(useNode, iconId) {
  if (!useNode || !iconId) {
    return;
  }

  const href = `${ICON_SPRITE}#${iconId}`;
  useNode.setAttribute("href", href);
  useNode.setAttributeNS("http://www.w3.org/1999/xlink", "href", href);
}

function getTemplate(templateId) {
  const template = document.getElementById(templateId);

  if (!template) {
    throw new Error(`Template ausente: ${templateId}`);
  }

  return template.content;
}

function clearNode(node) {
  if (!node) {
    return;
  }

  node.replaceChildren();
}

function extractHandle(url, fallback) {
  if (!url) {
    return fallback;
  }

  try {
    const pathname = new URL(url).pathname;
    const handle = pathname.split("/").filter(Boolean).pop();
    return handle || fallback;
  } catch (error) {
    return fallback;
  }
}
