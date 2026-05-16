/** @param {NS} ns **/
export async function main(ns) {

    const budgetRatio = 0.3;

    const money =
        ns.getServerMoneyAvailable("home");

    const budget = money * budgetRatio;

    let bestAction = null;
    let bestROI = 0;

    // 买新节点
    const newNodeCost =
        ns.hacknet.getPurchaseNodeCost();

    if (newNodeCost <= budget) {

        const gain =
            1; // 粗略估计

        const roi = gain / newNodeCost;

        bestAction = {
            type: "purchase"
        };

        bestROI = roi;
    }

    // 遍历已有节点
    const nodes =
        ns.hacknet.numNodes();

    for (let i = 0; i < nodes; i++) {

        const stats =
            ns.hacknet.getNodeStats(i);

        // level
        const levelCost =
            ns.hacknet.getLevelUpgradeCost(i, 1);

        if (levelCost <= budget) {

            const gain =
                stats.production * 0.05;

            const roi =
                gain / levelCost;

            if (roi > bestROI) {

                bestROI = roi;

                bestAction = {
                    type: "level",
                    node: i
                };
            }
        }

        // RAM
        const ramCost =
            ns.hacknet.getRamUpgradeCost(i, 1);

        if (ramCost <= budget) {

            const gain =
                stats.production * 0.15;

            const roi =
                gain / ramCost;

            if (roi > bestROI) {

                bestROI = roi;

                bestAction = {
                    type: "ram",
                    node: i
                };
            }
        }

        // core
        const coreCost =
            ns.hacknet.getCoreUpgradeCost(i, 1);

        if (coreCost <= budget) {

            const gain =
                stats.production * 0.1;

            const roi =
                gain / coreCost;

            if (roi > bestROI) {

                bestROI = roi;

                bestAction = {
                    type: "core",
                    node: i
                };
            }
        }
    }

    if (!bestAction) {
        ns.tprint("No profitable hacknet upgrade.");
        return;
    }

    switch (bestAction.type) {

        case "purchase":

            ns.hacknet.purchaseNode();

            ns.tprint("Purchased new hacknet node.");

            break;

        case "level":

            ns.hacknet.upgradeLevel(
                bestAction.node,
                1
            );

            ns.tprint(
                `Upgraded node ${bestAction.node} level`
            );

            break;

        case "ram":

            ns.hacknet.upgradeRam(
                bestAction.node,
                1
            );

            ns.tprint(
                `Upgraded node ${bestAction.node} RAM`
            );

            break;

        case "core":

            ns.hacknet.upgradeCore(
                bestAction.node,
                1
            );

            ns.tprint(
                `Upgraded node ${bestAction.node} core`
            );

            break;
    }
}