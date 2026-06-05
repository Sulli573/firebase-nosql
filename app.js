const express = require('express');

const db = require('./db');

const app = express();

// Middleware intégré dans express puisse lire le corps du json sinon il sortira tjr "indifined" dans req.body
app.use(express.json());

//routes
app.get('/', async (req, res) => {
    res.json({message: 'j utilise express pour créer une api avec firebase'});
})
// Pour ajouter un user
app.post('/users', async (req, res) => {
    const user = req.body;
    //si users existe il va ajouter sinon il va créer la collection users et ajouter le user
    try {
       //await db.collection('Users').add(user);
        await db.collection('Users').doc('123456789').set({username: "René"});
       res.json({message: 'utilisateur ajouté'})
   
        
    }catch (e) {
        console.log(e)
        res.status(500).json({message: 'erreur serveur lors de l ajout de l utilisateur'})

}
})

// Pour récupérer un user, avec params
app.get('/users/:id', async (req, res) => {
    const doc = await db.collection('Users').doc(req.params.id).get();
    // avec juste res.json(doc) on aurait eu un objet avec plein de méthodes et d'infos sur le document, mais pour n'avoir que les données du document on utilise doc.data()
    //res.json(doc)
    const user ={id:doc.id,...doc.data()}
    res.json(user)
})

//Mettre à jour les données d'un user
app.put('/users/:id', async (req, res) => {
    //const userUpdate = req.body;
    try {  
    //const user = await db.collection('Users').doc(req.params.id)
    //await user.update(userUpdate)
    //équivalent de findByIdAndUpdate
    await db.collection('Users').doc(req.params.id).update(req.body)
    res.json({message: 'utilisateur modifié'})
}catch (e) {
    res.status(500).json({message: 'erreur serveur lors de la modification de l utilisateur'})
}
})

app.get('/users', async (req, res) => {
    const users = await db.collection('Users').get();
    console.log(users.docs.length)
    //console.log(typeof users.docs)
    const allUsers = users.docs.map(doc => {
        return {id:doc.id, ...doc.data()}
    })
    //res.json(users.docs)
    res.json(allUsers)
})

app.delete('/users/:id', async (req, res) => {
    await db.collection('Users').doc(req.params.id).delete();
    res.json({message: 'utilisateur supprimé'})
})

//écoute sur un port
app.listen(3000, () => {
    console.log('Serveur démarré sur le port 3000');
})