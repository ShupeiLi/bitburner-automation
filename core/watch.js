/** @param {NS} ns **/
export async function main(ns) {
    const interval = ns.args[0] || 60000;

    while (true) {
        ns.clearLog();

        ns.run("/core/scan.js");
        await ns.sleep(500);

        ns.run("/core/buy-programs.js");
        await ns.sleep(500);

        ns.run("/core/player.js");
        await ns.sleep(500);

        ns.run("/core/factions.js");
        await ns.sleep(500);

        ns.run("/core/nuke.js");
        await ns.sleep(500);

        ns.run("/core/backdoor.js");
        await ns.sleep(500);

        ns.run("/core/buy-servers.js");
        await ns.sleep(500);

        ns.run("/core/scan.js");
        await ns.sleep(500);

        ns.run("/core/clean.js");
        await ns.sleep(500);

        ns.run("/core/attack.js");
        await ns.sleep(500);

        ns.run("/core/hacknet.js");
        await ns.sleep(500);

        ns.run("/core/status.js");

        await ns.sleep(interval);
    }
}