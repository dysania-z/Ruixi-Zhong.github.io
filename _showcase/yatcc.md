---
show: true
group: Projects
width: 12
date: 2026-10-01 00:01:00 +0800
---

<div class="p-4">
    <h2>YatCC-OL Docker Compute Integration</h2>
    <hr />
    <p class="text-muted">Sep. 2026 – present</p>
    <p>
        I built a Docker CLI plugin that attaches remote Docker hosts to a control plane over Redis request-response calls.
        The plugin can create and manage containers from templates.
        Container labels and a local ledger record anonymous mounts, so a plugin restart can still clean them up.
        I also fixed backend channel matching and error handling.
    </p>
    <p class="mb-0">
        Existing Docker hosts can be managed from one control plane.
        Container state stays there: after a restart the plugin can still operate the original containers and remove mounts it created.
        Registration, run, offline, and delete have been exercised on a real path.
    </p>
</div>
