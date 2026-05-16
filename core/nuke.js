/** @param {NS} ns **/
export async function main(ns) {

    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    for (const s of servers) {

        if (s === "home") continue;

        try {

            if (ns.fileExists("BruteSSH.exe")) {
                ns.brutessh(s);
            }

            if (ns.fileExists("FTPCrack.exe")) {
                ns.ftpcrack(s);
            }

            if (ns.fileExists("relaySMTP.exe")) {
                ns.relaysmtp(s);
            }

            if (ns.fileExists("HTTPWorm.exe")) {
                ns.httpworm(s);
            }

            if (ns.fileExists("SQLInject.exe")) {
                ns.sqlinject(s);
            }

            if (
                ns.getServerNumPortsRequired(s)
                <=
                ns.getServer(s).openPortCount
            ) {
                ns.nuke(s);

                ns.tprint(`NUKED: ${s}`);
            }

        } catch (e) {}
    }
}