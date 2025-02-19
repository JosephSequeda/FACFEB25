module.exports = {
  async up(db, client) {
    // Comprobamos si la colección 'users' ya existe
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'users');
    
    if (!collectionExists) {
      try {
        await db.createCollection('users');
        console.log('Colección "users" creada.');
      } catch (err) {
        console.error('Error al crear la colección "users":', err);
      }
    } else {
      console.log('La colección "users" ya existe, no se crea.');
    }
  },

  async down(db, client) {
    // Comprobamos si la colección 'users' existe antes de intentar eliminarla
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'users');

    if (collectionExists) {
      try {
        await db.collection('users').drop();
        console.log('Colección "users" eliminada.');
      } catch (err) {
        console.error('Error al eliminar la colección "users":', err);
      }
    } else {
      console.log('La colección "users" no existe, no se puede eliminar.');
    }
  }
};
