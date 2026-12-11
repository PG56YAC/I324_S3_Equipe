// Compte les tâches terminées
const db = require('../persistence');

module.exports = async (req, res) => {
    // Récupère toutes les tâches de la liste
    const taches = await db.getItems();

    // Compte les tâches dont completed vaut true
    let nombreTerminees = 0;
    for (let index = 0; index < taches.length; index++) {
        if (taches[index].completed === true) {
            nombreTerminees++;
        }
    }

    // Renvoie le résultat sous la forme demandée par l'issue
    res.send({ terminees: nombreTerminees });
};
