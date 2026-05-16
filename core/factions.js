/** @param {NS} ns **/
export async function main(ns) {
    const invites = ns.singularity.checkFactionInvitations();

    for (const faction of invites) {
        const ok = ns.singularity.joinFaction(faction);
        if (ok) ns.tprint(`JOINED ${faction}`);
    }

    const player = ns.getPlayer();
    const factions = player.factions || [];

    const priority = [
        "CyberSec",
        "NiteSec",
        "The Black Hand",
        "BitRunners",
    ];

    for (const faction of priority) {
        if (!factions.includes(faction)) continue;

        const types = ns.singularity.getFactionWorkTypes(faction);

        if (!types.includes("hacking")) continue;

        const ok = ns.singularity.workForFaction(faction, "hacking", false);

        if (ok) {
            ns.tprint(`WORKING for ${faction} | hacking`);
            return;
        }
    }

    ns.tprint("No suitable faction work found.");
}