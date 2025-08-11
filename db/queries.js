const { Pool } = require("pg");

const pool = require("./pool");

async function init() {
  const createSQL = `
    create table if not exists messages (
      message_id serial primary key,
      text text not null,
      user_name text not null,
      added timestamptz not null default now()
    );
  `;
  await pool.query(createSQL);

  const { rows } = await pool.query("select count(*)::int as c from messages;");
  if (rows[0].c === 0) {
    await pool.query(
      `insert into messages (text, user_name)
       values ($1, $2), ($3, $4), ($5, $6);`,
      ["Hi there!", "Amando", "Hello World!", "Charles", "Sup g!", "Lolli"]
    );
  }
}

async function getAllMessages() {
  const { rows } = await pool.query(
    `select 
       message_id as "messageId",
       text,
       user_name as "user",
       added
     from messages
     order by message_id desc;`
  );
  return rows;
}

async function getMessageById(id) {
  const { rows } = await pool.query(
    `select 
         message_id as "messageId",
         text,
         user_name as "user",
         added
       from messages
       where message_id = $1;`,
    [id]
  );
  return rows[0] || null;
}

async function createMessage({ text, user }) {
  const { rows } = await pool.query(
    `insert into messages (text, user_name) values ($1, $2)
       returning message_id as "messageId", text, user_name as "user", added;`,
    [text, user]
  );
  return rows[0];
}

module.exports = { init, getAllMessages, getMessageById, createMessage };
