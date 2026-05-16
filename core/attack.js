import { pickBestTarget } from "/utils/target.js";

/** @param {NS} ns **/
export async function main(ns) {
    const target = ns.args[0] || pickBestTarget(ns);

    const hackScript = "/hack/hack.js";
    const growScript = "/hack/grow.js";
    const weakenScript = "/hack/weaken.js";

    const money = ns.getServerMoneyAvailable(target);
    const maxMoney = ns.getServerMaxMoney(target);
    const sec = ns.getServerSecurityLevel(target);
    const minSec = ns.getServerMinSecurityLevel(target);

    let plan;

    if (sec > minSec + 5) {
        plan = [
            { script: weakenScript, ratio: 1.0, name: "weaken" },
        ];
    } else if (money < maxMoney * 0.9) {
        plan = [
            { script: growScript, ratio: 0.7, name: "grow" },
            { script: weakenScript, ratio: 0.3, name: "weaken" },
        ];
    } else {
        plan = [
            { script: hackScript, ratio: 0.2, name: "hack" },
            { script: growScript, ratio: 0.5, name: "grow" },
            { script: weakenScript, ratio: 0.3, name: "weaken" },
        ];
    }

    ns.tprint(
        `ATTACK ${target} | money=${(money / maxMoney * 100).toFixed(1)}% ` +
        `sec+${(sec - minSec).toFixed(1)}`
    );

    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean)
        .filter(s => ns.hasRootAccess(s));

    for (const host of servers) {
        const maxRam = ns.getServerMaxRam(host);
        const usedRam = ns.getServerUsedRam(host);
        const reserveRam = host === "home" ? 16 : 0;
        const freeRam = maxRam - usedRam - reserveRam;

        if (freeRam <= 0) continue;

        for (const item of plan) {
            const scriptRam = ns.getScriptRam(item.script, "home");
            const ramBudget = freeRam * item.ratio;
            const threads = Math.floor(ramBudget / scriptRam);

            if (threads <= 0) continue;

            await ns.scp(item.script, host);

            const pid = ns.exec(item.script, host, threads, target);

            if (pid !== 0) {
                ns.tprint(`${host}: ${item.name} x${threads}`);
            }
        }
    }
}