/** @param {NS} ns **/
export async function main(ns) {
    const visited = new Set();
    const queue = ["home"];

    while (queue.length > 0) {
        const server = queue.shift();

        if (visited.has(server)) continue;
        visited.add(server);

        const neighbors = ns.scan(server);

        for (const n of neighbors) {
            if (!visited.has(n)) {
                queue.push(n);
            }
        }
    }

    const servers = [...visited];

    ns.tprint("=== SERVERS ===");

    for (const s of servers) {
        ns.tprint(s);
    }

    await ns.write(
        "/config/servers.txt",
        servers.join("\n"),
        "w"
    );
}