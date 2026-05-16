function findPath(ns, target) {
    const visited = new Set();
    const queue = [["home"]];

    while (queue.length > 0) {
        const path = queue.shift();
        const node = path[path.length - 1];

        if (node === target) return path;
        if (visited.has(node)) continue;

        visited.add(node);

        for (const next of ns.scan(node)) {
            if (!visited.has(next)) {
                queue.push([...path, next]);
            }
        }
    }

    return null;
}

/** @param {NS} ns **/
export async function main(ns) {
    const targets = [
        "CSEC",
        "avmnite-02h",
        "I.I.I.I",
        "run4theh111z",
    ];

    for (const target of targets) {
        const server = ns.getServer(target);

        if (server.backdoorInstalled) {
            ns.tprint(`${target}: already backdoored`);
            continue;
        }

        if (!ns.hasRootAccess(target)) {
            ns.tprint(`${target}: no root access`);
            continue;
        }

        if (ns.getHackingLevel() < ns.getServerRequiredHackingLevel(target)) {
            ns.tprint(`${target}: hacking level too low`);
            continue;
        }

        const path = findPath(ns, target);

        if (!path) {
            ns.tprint(`${target}: path not found`);
            continue;
        }

        ns.singularity.connect("home");

        for (const host of path.slice(1)) {
            ns.singularity.connect(host);
        }

        ns.tprint(`Installing backdoor on ${target}...`);
        await ns.singularity.installBackdoor();

        ns.singularity.connect("home");
        ns.tprint(`BACKDOORED ${target}`);
    }
}