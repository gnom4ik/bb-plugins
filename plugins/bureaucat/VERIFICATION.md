# Bureaucat v0.3.0 verification

Checked on 2026-11-23.

- Strict TypeScript checking passes.
- All 30 tests pass, including existing task flows, catalog coverage, validation,
  confirmation of every API write, and page read/create forms using fixtures.
- Server, app and host bundles build successfully with Plugin SDK 0.6.79.
- Official CLI v0.16.45 archives are pinned to published SHA-256 digests.
  The installed Linux amd64 archive passed checksum verification.
- Live read-only checks pass for pages, cycles, modules, saved views, members,
  project stats, workflow configuration and project settings.
- The installed plugin's identity, assigned-task and API reads pass through the
  selected execution machine. Legacy task commands now translate to official
  API operations because the new CLI removes their old command names.
- Desktop browser verification confirms Bureaucat navigation, assigned tasks,
  section controls and the Pages empty state. A screenshot was visually checked.
- The plugin installs and reloads as Bureaucat v0.3.0 with existing settings.

Live verification does not create, edit or delete service records. Write paths
are checked with fixtures; actual permissions and workflow restrictions remain
owned by Bureaucat. The board groups the current task page, not the complete
project. Workflow graphs use structured JSON fields or Bureaucat's web editor.
File uploads are website operations. No public release was published.

The previous source path and versioned CLI binary remain available for recovery.
Rolling back to that source also requires restoring its old CLI binary path.
