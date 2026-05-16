import { pickBestTarget } from "/utils/target.js";

/** @param {NS} ns **/
export async function main(ns) {
    const target = ns.args[0] || pickBestTarget(ns);

    const weakenScript = "/hack/weaken.js";
    const growScript = "/hack/grow.js";

    const money = ns.getServerMoneyAvailable(target);
    const maxMoney = ns.getServerMaxMoney(target);
    const sec = ns.getServerSecurityLevel(target);
    const minSec = ns.getServerMinSecurityLevel(target);

    ns.tprint(`PREP TARGET: ${target}`);
    ns.tprint(`Money: ${(money / maxMoney * 100).toFixed(2)}%`);
    ns.tprint(`Sec: +${(sec - minSec).toFixed(2)}`);

    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean)
        .filter(s => ns.hasRootAccess(s));

    const script = sec > minSec + 3 ? weakenScript : growScript;

    for (const host of servers) {
        const maxRam = ns.getServerMaxRam(host);
        const usedRam = ns.getServerUsedRam(host);
        const reserveRam = host === "home" ? 16 : 0;
        const freeRam = maxRam - usedRam - reserveRam;

        const ram = ns.getScriptRam(script, "home");
        const threads = Math.floor(freeRam / ram);

        if (threads <= 0) continue;

        await ns.scp(script, host);
        ns.exec(script, host, threads, target);
    }
}