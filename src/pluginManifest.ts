/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Calendar & Schedule Agenda Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-calendar`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-calendar',
  version: '0.1.0-alpha.1',
  moduleId: 'calendar',
  kind: 'route-cluster',
  title: 'Calendar & Schedule Agenda Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/models"
]),
  sourceFileCount: 13,
  sourceFiles: Object.freeze([
  "src/components/CalendarScreen.tsx",
  "src/components/calendarScreen/CalendarAgenda.tsx",
  "src/components/calendarScreen/CalendarDayPanel.tsx",
  "src/components/calendarScreen/CalendarMonthGrid.tsx",
  "src/components/calendarScreen/shared.ts",
  "src/components/calendarScreen/useCalendarScreen.tsx",
  "src/components/routes/calendar.tsx",
  "src/domain/calendarExport.ts",
  "src/domain/calendarExport/genericIcs.ts",
  "src/domain/calendarExport/googleCalendar.ts",
  "src/domain/calendarExport/multiSpeciesAgenda.ts",
  "src/domain/calendarExport/taskIcsBuilder.ts",
  "src/domain/calendarExport/taskTitlesAndDeepLinks.ts"
]),
});
