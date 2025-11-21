
require('dotenv').config();

const express = require('express');
const app = express();

const path = require('node:path');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

const indexRouter = require('./routes/indexRouter');
app.use('/', indexRouter );


app.listen(3000, (error) => {
  if(error) {
    console.log(error);
  } else {
    console.log('Server is running on port 3000....')
  }
});


// Attempt to connect to Postgres only if relevant env vars are provided.
// if (process.env.HOST && process.env.DATABASE) {
//   try {
//     const sslCa = fs.existsSync("./ca.pem") ? fs.readFileSync("./ca.pem").toString() : undefined;

//     const config = {
//       user: process.env.USER,
//       password: process.env.PASSWORD,
//       host: process.env.HOST,
//       port: process.env.PORT,
//       database: process.env.DATABASE,
//       ssl: sslCa ? { rejectUnauthorized: true, ca: sslCa } : undefined,
//     };

//     const client = new pg.Client(config);
//     client.connect(function (err) {
//       if (err) {
//         console.error('Failed to connect to Postgres:', err.message || err);
//         return;
//       }
//       client.query("SELECT VERSION()", [], function (err, result) {
//         if (err) {
//           console.error('Postgres query error:', err.message || err);
//         } else {
//           console.log(result.rows[0]);
//         }
//         client.end(function (err) {
//           if (err) console.error('Error closing Postgres client:', err.message || err);
//         });
//       });
//     });
//   } catch (err) {
//     console.error('Postgres setup skipped due to error:', err.message || err);
//   }
// } else {
//   console.log('Postgres environment variables not set; skipping DB connection.');
// }