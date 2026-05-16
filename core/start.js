/** @param {NS} ns **/
export async function main(ns) {
    ns.tprint("=== SCANNING ===");
    ns.run("/core/scan.js");
    await ns.sleep(1000);

    ns.tprint("=== NUKING ===");
    ns.run("/core/nuke.js");
    await ns.sleep(1000);

    ns.tprint("=== DEPLOYING BEST TARGET ===");
    ns.run("/core/deploy.js");
}