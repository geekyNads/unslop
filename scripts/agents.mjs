// Runs in the browser too, so nothing here may read files.

// <tag> blocks become headings, for agents whose guides suggest one plain format.
const headings = text => text.replace(/^<\/\w+>\n?/gm, '').replace(/^<(\w+)>$/gm, (_, tag) =>
  `## ${tag[0].toUpperCase()}${tag.slice(1).replaceAll('_', ' ')}`).trim();

/** The same brief and rules, arranged the way each agent's own guide recommends. */
export const agents = [
  { id: 'claude', name: 'Claude Code', write: (brief, rules) => `${brief}\n\n${rules}` },
  { id: 'codex', name: 'Codex', write: (brief, rules) => `${brief}\n\n${rules}

<working>
Read the components and tokens already in this project and reuse them. Make the change now rather than replying with a plan.
Run it and take screenshots at 1280px and 360px wide. Fix anything that breaks a rule or fails done_when, then stop.
</working>` },
  { id: 'copilot', name: 'Copilot', write: (brief, rules) => `${headings(brief)}\n\n${headings(rules)}

## Steps
1. Find the closest existing component in this workspace and follow its structure, naming and tokens.
2. Build the element with every behaviour listed above.
3. Go through Behavior and Done when line by line, and fix whatever is missing.
4. Change only the files this element needs.` },
  { id: 'cursor', name: 'Cursor', write: (brief, rules) => `${brief}\n\n${rules}

<working>
Search the codebase for existing components and tokens first, and name the files you are following.
When it is built, open it in the browser, try every behaviour above, and check it at 360px wide. Fix what fails before you finish.
</working>` },
  // Constraints first and the task last.
  { id: 'gemini', name: 'Gemini', write: (brief, rules) => {
    const [task, ...details] = headings(brief).split('\n\n');
    return `${headings(rules)}\n\n${details.join('\n\n')}

## Task
Following the rules and behaviour above: ${task}
Include every state listed. Return complete, working code with nothing left as a placeholder.`;
  } },
];

/** What people paste. A line in `extra` named after an agent is added to its task. */
export const promptFor = (id, { brief, extra = {} }, rules) =>
  `${agents.find(agent => agent.id === id).write(extra[id] ? brief.replace(/^.+$/m, task => `${task} ${extra[id]}`) : brief, rules)}\n`;
