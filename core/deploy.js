import { pickBestTarget } from "/utils/target.js";

/** @param {NS} ns **/
export async function main(ns) {
    const script = "/hack/basic-hack.js";
    const target = ns.args[0] || pickBestTarget(ns);

    ns.tprint(`BEST TARGET: ${target}`);

    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    for (const host of servers) {
        if (!ns.hasRootAccess(host)) continue;

        const maxRam = ns.getServerMaxRam(host);
        const usedRam = ns.getServerUsedRam(host);

        const reserveRam = host === "home" ? 16 : 0;
        const freeRam = maxRam - usedRam - reserveRam;

        const scriptRam = ns.getScriptRam(script, "home");
        const threads = Math.floor(freeRam / scriptRam);

        if (threads <= 0) continue;

        // 如果这个 host 已经在跑同 target，就不要动它
        const alreadyRunning = ns.ps(host).some(p =>
            p.filename === script &&
            p.args[0] === target
        );

        if (alreadyRunning) continue;

        // 只杀 basic-hack，不误伤别的脚本
        for (const p of ns.ps(host)) {
            if (p.filename === script) {
                ns.kill(p.pid);
            }
        }

        await ns.scp(script, host);

        const pid = ns.exec(script, host, threads, target);

        if (pid !== 0) {
            ns.tprint(`DEPLOYED ${host} | ${threads} threads -> ${target}`);
        }
    }
}