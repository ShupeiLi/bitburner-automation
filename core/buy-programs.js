/** @param {NS} ns **/
export async function main(ns) {
    const programs = [
        "BruteSSH.exe",
        "FTPCrack.exe",
        "relaySMTP.exe",
        "HTTPWorm.exe",
        "SQLInject.exe",
    ];

    // 先买 TOR
    if (!ns.singularity.purchaseTor()) {
        ns.tprint("TOR not bought or already owned.");
    }

    for (const p of programs) {
        if (ns.fileExists(p, "home")) continue;

        const ok = ns.singularity.purchaseProgram(p);

        if (ok) {
            ns.tprint(`BOUGHT ${p}`);
        }
    }
}