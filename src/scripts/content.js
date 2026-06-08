const CONTENT_FILES = {
  profile: new URL("../content/profile.json", import.meta.url),
  projects: new URL("../content/projects.json", import.meta.url),
  skills: new URL("../content/skills.json", import.meta.url)
};

export async function loadHomeContent() {
  const [profile, projects, skills] = await Promise.all([
    fetchJson(CONTENT_FILES.profile),
    fetchJson(CONTENT_FILES.projects),
    fetchJson(CONTENT_FILES.skills)
  ]);

  return { profile, projects, skills };
}

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Falha ao carregar ${url.pathname}: ${response.status}`);
  }

  return response.json();
}
