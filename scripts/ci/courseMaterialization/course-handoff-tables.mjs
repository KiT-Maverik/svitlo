/** Pure PR-description reconciliation for committed Course handoffs.
 * Preserve immutable placement identities and linked child PRs; never infer
 * workflow progress or approval from generated metadata.
 */
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const pathPattern = /^[A-Za-z0-9_/-]+(?:\.ts)?$/;
const safePath = value =>
  typeof value === 'string' &&
  pathPattern.test(value) &&
  value.split('/').every(part => part && part !== '.' && part !== '..');
const kinds = ['lessons', 'episodes', 'assessments'];
const singular = { lessons: 'lesson', episodes: 'episode', assessments: 'assessment' };
const headings = { lessons: 'Lessons', episodes: 'Episodes', assessments: 'Assessments' };
const tick = String.fromCharCode(96);
const key = (id, path) => id.toLowerCase() + '\0' + path;
const markers = (kind, version) => [
  '<!-- svitlo-course-' + kind + ':v' + version + ':begin -->',
  '<!-- svitlo-course-' + kind + ':v' + version + ':end -->',
];
const legacyHeader = kind =>
  '| UUID | Placement | Order | Kind | Source | ' +
  (kind === 'assessments' ? 'Lesson dependencies | ' : '') +
  'Status | Child PR | Next action | Evidence |';
const legacyDivider = kind =>
  '| ' + Array.from({ length: kind === 'assessments' ? 10 : 9 }, () => '---').join(' | ') + ' |';

function prUrl(value, repository) {
  if (!value || value === '—') return null;
  let raw = value.trim();
  const markdown = /^\[(.*)\]\((https:\/\/github\.com\/[^()\s]+)\)$/.exec(raw);
  if (markdown) raw = markdown[2];
  let match = /^#([1-9]\d*)$/.exec(raw);
  if (match) {
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository ?? ''))
      throw Error('Course child PR number requires a verified repository');
    raw = 'https://github.com/' + repository + '/pull/' + match[1];
  }
  match = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\/pull\/([1-9]\d*)$/.exec(raw);
  if (!match || (repository && match[1].toLowerCase() !== repository.toLowerCase()))
    throw Error('Invalid or foreign Course child PR link');
  return raw;
}

function locate(body, kind, repository) {
  const found = [];
  for (const version of [1, 2]) {
    const [start, end] = markers(kind, version);
    const a = body.indexOf(start),
      b = body.indexOf(end);
    if (a < 0 && b < 0) continue;
    if (
      a < 0 ||
      b < a ||
      body.indexOf(start, a + start.length) !== -1 ||
      body.indexOf(end, b + end.length) !== -1 ||
      (a > 0 && body[a - 1] !== '\n') ||
      (b + end.length < body.length && !['\r', '\n'].includes(body[b + end.length]))
    )
      throw Error('Malformed managed Course inventory markers: ' + kind);
    const content = body.slice(a + start.length, b).trim();
    const lines = content ? content.split(/\r?\n/) : [];
    const prior = new Map();
    if (version === 1) {
      if (lines[0] !== legacyHeader(kind) || lines[1] !== legacyDivider(kind))
        throw Error('Malformed legacy Course inventory headings: ' + kind);
      for (const line of lines.slice(2)) {
        if (!line.startsWith('| ') || !line.endsWith(' |')) throw Error('Malformed legacy Course inventory row');
        const cells = line.slice(2, -2).split(' | ');
        if (cells.length !== (kind === 'assessments' ? 10 : 9) || !uuid.test(cells[0]) || !safePath(cells[1]))
          throw Error('Malformed legacy Course inventory row');
        const identity = key(cells[0], cells[1]);
        if (prior.has(identity)) throw Error('Duplicate managed Course placement');
        prior.set(identity, prUrl(cells[kind === 'assessments' ? 7 : 6], repository));
      }
    } else {
      let parent = false;
      for (const line of lines) {
        if (line.startsWith('  - ')) {
          if (kind !== 'assessments' || !parent) throw Error('Unexpected Course dependency list item');
          continue;
        }
        const match = /^- (.+) <!-- svitlo-course-placement:([0-9a-f-]{36}):([A-Za-z0-9_/-]+) -->$/.exec(line);
        if (!match || !uuid.test(match[2]) || !safePath(match[3]))
          throw Error('Malformed managed Course list item: ' + kind);
        parent = true;
        const link = /^\[(.*)\]\((https:\/\/github\.com\/[^()\s]+)\)$/.exec(match[1]);
        if (!link && /^\[/.test(match[1])) throw Error('Malformed Course child PR link');
        const identity = key(match[2], match[3]);
        if (prior.has(identity)) throw Error('Duplicate managed Course placement');
        prior.set(identity, prUrl(link?.[2], repository));
      }
    }
    found.push({ a, b: b + end.length, prior, version });
  }
  if (found.length > 1) throw Error('Both legacy and current managed Course blocks present: ' + kind);
  return found[0] ?? null;
}

function label(title, id) {
  if (typeof title !== 'string' || !title.trim() || title.length > 2048 || /[\r\n]/.test(title))
    throw Error('Course handoff title is missing or unsafe');
  const safe = title
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/[\\*_[\]()!=#~|]/g, '\\$&')
    .replaceAll(tick, '&#96;');
  return safe + ' — ' + tick + id + tick;
}

function renderLabel(row, url) {
  const fallback = row.slug?.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, char => char.toUpperCase());
  const text = label(row.displayTitle ?? fallback, row.id);
  return url ? '[' + text + '](' + url + ')' : text;
}

function validate(kind, rows) {
  if (!Array.isArray(rows)) throw Error('Missing Course inventory: ' + kind);
  const seen = new Set();
  for (const row of rows) {
    if (
      !uuid.test(row?.id ?? '') ||
      !safePath(row.placementPath) ||
      !safePath(row.sourcePath) ||
      row.type !== singular[kind] ||
      !Array.isArray(row.orderPath) ||
      !row.orderPath.length ||
      row.orderPath.some(n => !Number.isSafeInteger(n) || n < 0) ||
      !['new', 'reused', 'overridden'].includes(row.kind) ||
      ![
        'pending-lesson-stage1',
        'pending-lesson-override',
        'pending-episode-scenario',
        'pending-assessment-design',
        'verified-reference',
        'materialized-source',
      ].includes(row.status)
    )
      throw Error('Invalid verified Course inventory row');
    const identity = key(row.id, row.placementPath);
    if (seen.has(identity)) throw Error('Duplicate Course placement');
    seen.add(identity);
    renderLabel(row, null);
    if (
      kind === 'assessments' &&
      (!Array.isArray(row.lessonDependencies) ||
        !row.lessonDependencies.length ||
        row.lessonDependencies.some(path => !safePath(path)))
    )
      throw Error('Assessment inventory requires verified Lesson dependency paths');
  }
}

function courseRoot(row) {
  const match = /^(.*\/data\/courses\/[A-Za-z0-9_-]+\/[0-9a-f-]{36})\/.+$/.exec(row.placementPath);
  if (!match) throw Error('Course placement lacks canonical root: ' + row.placementPath);
  return match[1];
}

function render(kind, rows, previous, lessons, lessonLinks) {
  const [start, end] = markers(kind, 2);
  const seen = new Set();
  const lines = [];
  for (const row of rows) {
    const identity = key(row.id, row.placementPath);
    seen.add(identity);
    const existing = previous?.get(identity);
    lines.push(
      '- ' +
        renderLabel(row, existing) +
        ' <!-- svitlo-course-placement:' +
        row.id.toLowerCase() +
        ':' +
        row.placementPath +
        ' -->',
    );
    if (kind === 'assessments') {
      const root = courseRoot(row);
      for (const relative of row.lessonDependencies) {
        const lesson = lessons.get(root + '/' + relative);
        if (!lesson) throw Error('Assessment references a missing Course Lesson placement: ' + relative);
        lines.push('  - ' + renderLabel(lesson, lessonLinks.get(key(lesson.id, lesson.placementPath))));
      }
    }
  }
  for (const identity of previous?.keys() ?? [])
    if (!seen.has(identity))
      throw Error('Existing Course handoff identity missing from verified inventory; reconcile explicitly');
  return [start, ...lines, end].join('\n');
}

/** Remove only historical, explicitly archived Course handoff blocks.
 * All other owner prose remains unchanged. Damaged archival markers fail closed.
 */
function pruneArchived(body) {
  const pattern =
    /\n### (Lessons|Episodes|Assessments)\n+(?:\*\*[^\n]+\*\*\n+)?<!-- (archived-svitlo-course-[a-z0-9-]+:v1):begin -->[\s\S]*?<!-- \2:end -->(?=\n|$)/g;
  const cleaned = body.replace(pattern, '');
  if (cleaned.includes('<!-- archived-svitlo-course-'))
    throw Error('Malformed or unrecognized archived Course inventory block');
  return cleaned;
}

/** Reconcile three managed sections in place, migrating v1 tables to v2 lists.
 * No GitHub calls, child PR creation, source edits or status inference.
 * Existing linked PRs are identified by exact UUID + placement, not display title.
 */
export function reconcileCourseHandoffTables(body, inventory, { repository } = {}) {
  if (typeof body !== 'string') throw Error('Current PR body required');
  const cleaned = pruneArchived(body);
  for (const kind of kinds) validate(kind, inventory?.[kind] ?? (kind === 'assessments' ? [] : undefined));
  const locations = new Map(kinds.map(kind => [kind, locate(cleaned, kind, repository)]));
  const lessons = new Map(inventory.lessons.map(row => [row.placementPath, row]));
  if (lessons.size !== inventory.lessons.length) throw Error('Duplicate Course Lesson placement path');
  const lessonLinks = new Map();
  for (const row of inventory.lessons)
    lessonLinks.set(
      key(row.id, row.placementPath),
      locations.get('lessons')?.prior.get(key(row.id, row.placementPath)) ?? null,
    );
  const sections = kinds.map(kind => ({
    kind,
    location: locations.get(kind),
    list: render(kind, inventory[kind] ?? [], locations.get(kind)?.prior, lessons, lessonLinks),
  }));
  const located = sections.filter(section => section.location).sort((x, y) => y.location.a - x.location.a);
  if (located.some((section, i) => i && section.location.b > located[i - 1].location.a))
    throw Error('Overlapping managed Course inventory blocks');
  let result = cleaned;
  for (const { location, list } of located) result = result.slice(0, location.a) + list + result.slice(location.b);
  for (const { kind, location, list } of sections)
    if (!location) result += (result.endsWith('\n') ? '\n' : '\n\n') + '### ' + headings[kind] + '\n\n' + list + '\n';
  return result;
}
