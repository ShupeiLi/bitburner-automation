/** @param {NS} ns **/
export async function main(ns) {
    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    const rows = [];

    for (const s of servers) {
        if (s === "home") continue;
        if (!ns.hasRootAccess(s)) continue;

        const required = ns.getServerRequiredHackingLevel(s);
        const maxMoney = ns.getServerMaxMoney(s);

        if (required > ns.getHackingLevel()) continue;
        if (maxMoney <= 0) continue;

        const money = ns.getServerMoneyAvailable(s);
        const minSec = ns.getServerMinSecurityLevel(s);
        const sec = ns.getServerSecurityLevel(s);

        const hackChance = ns.hackAnalyzeChance(s);
        const hackTime = ns.getHackTime(s);
        const growth = ns.getServerGrowth(s);

        const moneyRatio = money / maxMoney;
        const secPenalty = sec / minSec;

        const score =
            maxMoney *
            moneyRatio *
            hackChance *
            growth /
            hackTime /
            secPenalty;

        rows.push({
            server: s,
            score,
            moneyRatio,
            secDelta: sec - minSec,
            hackChance,
            hackTime,
            maxMoney,
        });
    }

    rows.sort((a, b) => b.score - a.score);

    ns.tprint("=== TARGET RANKING ===");

    for (const r of rows.slice(0, 10)) {
        ns.tprint(
            `${r.server.padEnd(20)} ` +
            `score=${ns.format.number(r.score).padStart(8)} ` +
            `money=${(r.moneyRatio * 100).toFixed(1)}% ` +
            `sec+${r.secDelta.toFixed(1)} ` +
            `chance=${(r.hackChance * 100).toFixed(1)}% ` +
            `time=${(r.hackTime / 1000).toFixed(1)}s ` +
            `max=${ns.format.number(r.maxMoney)}`
        );
    }
}