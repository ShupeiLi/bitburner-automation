import { pickBestTarget } from "/utils/target.js";

/** @param {NS} ns **/
export async function main(ns) {
    const target = ns.args[0] || pickBestTarget(ns);
    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    let totalThreads = 0;
    let runningHosts = 0;

    for (const host of servers) {
        const procs = ns.ps(host);
        const hackProcs = procs.filter(p => p.filename === "/hack/basic-hack.js");

        for (const p of hackProcs) {
            totalThreads += p.threads;
        }

        if (hackProcs.length > 0) runningHosts++;
    }

    const money = ns.getServerMoneyAvailable(target);
    const maxMoney = ns.getServerMaxMoney(target);
    const sec = ns.getServerSecurityLevel(target);
    const minSec = ns.getServerMinSecurityLevel(target);

    ns.tprint("=== HACK STATUS ===");
    ns.tprint(`Target: ${target}`);
    ns.tprint(`Money:  ${ns.format.number(money)} / ${ns.format.number(maxMoney)} (${(money / maxMoney * 100).toFixed(2)}%)`);
    ns.tprint(`Sec:    ${sec.toFixed(2)} / ${minSec.toFixed(2)} (+${(sec - minSec).toFixed(2)})`);
    ns.tprint(`Hosts:  ${runningHosts}`);
    ns.tprint(`Threads:${totalThreads}`);
	ns.tprint(`Income: ${ns.format.number(ns.getTotalScriptIncome()[0])}/sec`);
	ns.tprint(`Exp:    ${ns.format.number(ns.getTotalScriptExpGain())}/sec`);
}