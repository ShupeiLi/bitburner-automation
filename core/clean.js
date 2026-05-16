/** @param {NS} ns **/
export async function main(ns) {
    const workers = [
        "/hack/hack.js",
        "/hack/grow.js",
        "/hack/weaken.js",
        "/hack/basic-hack.js",
    ];

    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    for (const host of servers) {
        if (!ns.hasRootAccess(host)) continue;

        for (const p of ns.ps(host)) {
            if (workers.includes(p.filename)) {
                ns.kill(p.pid);
            }
        }
    }

    ns.tprint("Cleaned old worker scripts.");
}