module.exports = {
  async up(db, client) {
    // Comprobamos si la colección 'roles' ya existe
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'roles');
    
    // Si la colección no existe, la creamos
    if (!collectionExists) {
      await db.createCollection('roles');
      console.log('Colección "roles" creada.');
    } else {
      console.log('La colección "roles" ya existe, no se crea.');
    }
  },

  async down(db, client) {
    // Eliminamos la colección "roles" si existe
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(collection => collection.name === 'roles');

    if (collectionExists) {
      await db.collection('roles').drop();
      console.log('Colección "roles" eliminada.');
    } else {
      console.log('La colección "roles" no existe, no se puede eliminar.');
    }
  }
};
