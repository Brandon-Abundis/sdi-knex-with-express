/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('pet', table =>{
    table.increments(); //to increment id/key
    table.string('name', 250); //250 is the limit
    table.integer('pet_type_id'); // create type fro foreign key
    table.foreign('pet_type_id').references(`pet_type.id`); // add a foreign key
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.alterTable('pet', table => {
    table.dropForeign('pet_type_id')
  })
  .then(function() {
    return knex.schema.dropSchemaIfExists('pet')
  })
};
