/** @param {NS} ns **/
export function pickBestTarget(ns) {
    const servers = ns.read("/config/servers.txt")
        .split("\n")
        .filter(Boolean);

    const hackingLevel = ns.getHackingLevel();

    let best = "n00dles";
    let bestScore = 0;

    for (const s of servers) {
        if (s === "home") continue;
        if (!ns.hasRootAccess(s)) continue;

        const required = ns.getServerRequiredHackingLevel(s);
        const maxMoney = ns.getServerMaxMoney(s);

        if (required > hackingLevel) continue;
        if (maxMoney <= 0) continue;

        const money = ns.getServerMoneyAvailable(s);
        const minSec = ns.getServerMinSecurityLevel(s);
        const sec = ns.getServerSecurityLevel(s);

        const hackChance = ns.hackAnalyzeChance(s);
        const hackTime = ns.getHackTime(s);
        const growth = ns.getServerGrowth(s);

        // 当前状态惩罚：钱没长满、安全太高，就降低评分
        const moneyRatio = money / maxMoney;
        const secPenalty = sec / minSec;

        // 核心：单位时间期望收益
        const score =
            maxMoney *
            moneyRatio *
            hackChance *
            growth /
            hackTime /
            secPenalty;

        if (score > bestScore) {
            bestScore = score;
            best = s;
        }
    }

    return best;
}