export const DAY = 86400000;
export const TRAFFIC_WINDOWS = [7, 14, 30, 90, 365];
export const epoch = date => Date.parse(`${date}T00:00:00Z`);
export const day = ms => new Date(ms).toISOString().slice(0, 10);
export const isDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(epoch(value)) && day(epoch(value)) === value;
export const integer = value => Number.isSafeInteger(value) && value >= 0;

export function mergeTraffic(previous, observations, asOf) {
  const first = epoch(asOf) - 365 * DAY;
  const result = {};
  for (const [date, value] of Object.entries(previous ?? {})) {
    if (!isDate(date) || epoch(date) < first || date > asOf) continue;
    const row = integer(value) ? {count: value, uniques: null} : value;
    if (integer(row?.count) && (row.uniques === null || (integer(row.uniques) && row.uniques <= row.count))) {
      result[date] = row;
    }
  }
  const inputs = new Set();
  for (const {timestamp, count, uniques} of observations) {
    const date = typeof timestamp === 'string' ? timestamp.slice(0, 10) : null;
    if (!isDate(date) || date > asOf || inputs.has(date)
      || !integer(count) || !integer(uniques) || uniques > count) throw Error('invalid traffic observation');
    inputs.add(date);
    if (epoch(date) >= first) result[date] = {count, uniques};
  }
  return Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
}

export function trafficWindows(daily, asOf) {
  const rows = Object.entries(daily).filter(([date]) => date < asOf);
  return Object.fromEntries(TRAFFIC_WINDOWS.map(period => {
    const first = day(epoch(asOf) - period * DAY);
    const values = rows.filter(([date]) => date >= first);
    const days = values.length;
    const observed = days ? values.reduce((sum, [, row]) => sum + row.count, 0) : null;
    return [period, {count: days === period ? observed : null, observed, days}];
  }));
}

export function combineTrafficDays(projectDays) {
  if (!projectDays.length) return {};
  return Object.fromEntries(Object.keys(projectDays[0]).flatMap(date => {
    if (!projectDays.every(daily => integer(daily[date]?.count))) return [];
    return [[date, {count: projectDays.reduce((sum, daily) => sum + daily[date].count, 0)}]];
  }));
}

export function projectCatalog(catalog, dashboard) {
  if (!dashboard.projectScope) return catalog;
  const {projects, categories} = catalog;
  const discovered = dashboard.projectScope.filter(repo => !projects.some(p => p.repo === repo));
  return {
    categories: discovered.length ? {...categories, discovered: ['Новые репозитории', 'New repositories']} : categories,
    projects: [...projects.filter(p => dashboard.projectScope.includes(p.repo)), ...discovered.map(repo => ({
      repo, name: repo, category: 'discovered', ru: 'Публичный репозиторий ZeTer.', en: 'Public ZeTer repository.',
      stack: dashboard.repositories[repo]?.primaryLanguage || '—',
    }))],
  };
}
