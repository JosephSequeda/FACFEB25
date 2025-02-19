module.exports = {
  async up(db, client) {
    // Comprobamos si la colección 'convocatorias' ya existe
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'convocatorias');
    
    // Si la colección no existe, la creamos
    if (!collectionExists) {
      await db.createCollection('convocatorias');
      console.log('Colección "convocatorias" creada.');
    } else {
      console.log('La colección "convocatorias" ya existe, no se crea.');
    }
  },

  async down(db, client) {
    // Comprobamos si la colección 'convocatorias' existe antes de intentar eliminarla
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'convocatorias');

    if (collectionExists) {
      await db.collection('convocatorias').drop();
      console.log('Colección "convocatorias" eliminada.');
    } else {
      console.log('La colección "convocatorias" no existe, no se puede eliminar.');
    }
  }
};
