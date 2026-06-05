// La bibliothèque officielle pour utiliser Firebase coté serveur (comme Mangouse)
const admin = require('firebase-admin');

// Fichier json privé qui contient les clés d'accès à Firebase 
const serviceAccount = require('./serviceAccountKey.json');

// Initialisation de l'application Firebase avec les clés d'accès
admin.initializeApp({
    credential:admin.credential.cert(serviceAccount)
})

// au lieu de db on aurait pu nommer la variable connexion ou firebaseDb, mais db est plus court et plus facile à utiliser dans les autres fichiers
const db = admin.firestore();
// Pour utiliser toutes les méthodes héritéesde la base de données Firebase  dans les autres fichiers, on exporte l'objet db
module.exports = db;