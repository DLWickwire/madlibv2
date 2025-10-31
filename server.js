const express = require("express");

const app = express();

const PORT = 3001;

const libs =[];

app.use(express.static("public"));

app.get("/finished-madlib", (req, res) => {
  const pluralNoun = req.query.pluralNoun;
  const noun = req.query.noun;
  const verb = req.query.verb;
  const adjective = req.query.adjective;

  res.send(`
      <!doctype html>
        <html lang='en'>
        <head>
            <link href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css' rel='stylesheet' integrity='sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB' crossorigin='anonymous'>
        </head>
        <body class="bg-success p-2 bg-opacity-75 text-white">
        <div class="container text center border border-danger border-5">
    <h2> There once was a very big group of ${pluralNoun}s, </h2>
    <h2>They would constantly group up outside of the ${noun}.</h2>
    <h2>If you drove by them and honked your horn you could get them to ${verb},</h2>
    <h2> but be careful because it might make them ${adjective} if youre not careful!</h2>
    <h2> It doesn't really matter because we tend to do this every weekend regardless.</h2>
    </div>
    <form action="mad-libs-form.html" method="get">
     <button class="btn btn-danger rounded-0 float-end mt-5" type="submit"> Again? </button>
     </form>
    </body>
        </html>

    `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
