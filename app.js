const express = require('express');
const request = require('request');

const app = express();

app.get('/omikuji', (req, res) => {

    request(
        {
            url: 'https://yesno.wtf/api',
            json: true
        },
        (error, response, body) => {

            if (!error && response.statusCode === 200) {

                const fortunes = {
                    yes: '大吉',
                    no: '凶',
                    maybe: '吉'
                };

                const result = fortunes[body.answer] || '吉';

                res.send(`
                    <html>
                    <head>
                        <meta charset="UTF-8">
                        <title>今日のおみくじ</title>
                    </head>
                    <body>
                        <h1>🎍 今日のおみくじ 🎍</h1>

                        <h2>${result}</h2>

                        <img src="${body.image}" width="500">
                    </body>
                    </html>
                `);

            } else {

                res.send('API Error');

            }

        }
    );

});

app.listen(30028, () => {
    console.log('Server Start');
});