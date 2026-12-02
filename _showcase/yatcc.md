---
show: true
group: Projects
width: 12
date: 2026-10-01 00:01:00 +0800
---

<div class="p-4">
    <h2><span class="lang-en">YatCC-OL Docker Compute Integration</span><span class="lang-zh">YatCC-OL Docker 算力接入</span></h2>
    <hr />
    <p class="text-muted"><span class="lang-en">Sep. 2026 – present</span><span class="lang-zh">2026.09 – 至今</span></p>
    <div class="lang-en">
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
    <div class="lang-zh">
        <p>
            我实现了一个 Docker CLI 插件，通过 Redis 请求响应把远程 Docker 主机接到中控，并支持按模板创建和管理容器。容器标签和本地账本记录匿名挂载，插件重启后仍能清理。我还修复了后端连接频道匹配和异常处理。
        </p>
        <p class="mb-0">
            中控可以统一管理已有 Docker 主机，容器状态留在中控。插件重启后仍能操作原来的容器，并清理自己创建的挂载。注册、运行、离线和删除已经在真实链路上走通。
        </p>
    </div>
</div>
