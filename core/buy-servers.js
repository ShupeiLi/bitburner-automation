/** @param {NS} ns **/
export async function main(ns) {
    const prefix = "pserv-";
    const moneyRatio = 0.5;
    const minRam = 8;

    const serverLimit = ns.cloud.getServerLimit();
    const ramLimit = ns.cloud.getRamLimit();
    const budget = ns.getServerMoneyAvailable("home") * moneyRatio;

    let ram = minRam;

    while (
        ram * 2 <= ramLimit &&
        ns.cloud.getServerCost(ram * 2) <= budget
    ) {
        ram *= 2;
    }

    if (ns.cloud.getServerCost(ram) > budget) {
        ns.tprint("Not enough money to buy server.");
        return;
    }

    const purchased = ns.cloud.getServerNames();

    if (purchased.length < serverLimit) {
        const name = `${prefix}${purchased.length}`;
        const hostname = ns.cloud.purchaseServer(name, ram);

        if (!hostname) {
            ns.tprint(`Purchase failed: ${name} ${ram}GB`);
            return;
        }

        ns.tprint(`BOUGHT ${hostname} | ${ram}GB`);
        return;
    }

    let weakest = purchased[0];

    for (const s of purchased) {
        if (ns.getServerMaxRam(s) < ns.getServerMaxRam(weakest)) {
            weakest = s;
        }
    }

    const weakestRam = ns.getServerMaxRam(weakest);

    let upgradeRam = weakestRam * 2;

    while (
        upgradeRam * 2 <= ramLimit &&
        ns.cloud.getServerUpgradeCost(weakest, upgradeRam * 2) <= budget
    ) {
        upgradeRam *= 2;
    }

    if (
        upgradeRam <= weakestRam ||
        ns.cloud.getServerUpgradeCost(weakest, upgradeRam) > budget
    ) {
        ns.tprint(`No upgrade. Weakest: ${weakestRam}GB`);
        return;
    }

    ns.killall(weakest);

    const ok = ns.cloud.upgradeServer(weakest, upgradeRam);

    if (!ok) {
        ns.tprint(`Upgrade failed: ${weakest} -> ${upgradeRam}GB`);
        return;
    }

    ns.tprint(`UPGRADED ${weakest} | ${weakestRam}GB -> ${upgradeRam}GB`);
}