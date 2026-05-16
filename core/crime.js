/** @param {NS} ns **/
export async function main(ns) {
    if (ns.singularity.getCurrentWork()) {
        ns.tprint("Already working.");
        return;
    }

    const crimes = [
        "Shoplift",
        "Rob Store",
        "Mug",
        "Larceny",
        "Deal Drugs",
        "Bond Forgery",
        "Traffick Arms",
        "Homicide",
        "Grand Theft Auto",
        "Kidnap",
        "Assassination",
        "Heist",
    ];

    let bestCrime = "Shoplift";
    let bestScore = 0;

    for (const crime of crimes) {
        const chance = ns.singularity.getCrimeChance(crime);
        const stats = ns.singularity.getCrimeStats(crime);

        // 目标：优先刷 karma，同时别选成功率太低的
        const score = Math.abs(stats.karma) * chance / stats.time;

        if (score > bestScore && chance > 0.5) {
            bestScore = score;
            bestCrime = crime;
        }
    }

    ns.singularity.commitCrime(bestCrime, false);
    ns.tprint(`Committing crime: ${bestCrime}`);
}