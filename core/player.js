/** @param {NS} ns **/
export async function main(ns) {
    const city = "Sector-12";
    const university = "Rothman University";
    const course = "Algorithms";

    if (ns.singularity.getCurrentWork()) {
        ns.tprint("Already working/studying.");
        return;
    }

    ns.singularity.travelToCity(city);
    ns.singularity.universityCourse(university, course, false);

    ns.tprint(`Started studying ${course} at ${university}.`);
}