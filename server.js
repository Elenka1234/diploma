const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3107 });

wss.on('connection', (ws) => {

    ws.on('message', (data) => {
        const question = data.toString().toLowerCase();

        let answer = '';

        if (question.includes('истори')) {
            answer = 'Завод Тяжмаш основан в 1941 году в Сызрани. Начинал с военной продукции, теперь делает гидротурбины для ГЭС.';
        }
        else if (question.includes('цена') | question.includes('билет')) {
            answer = 'Взрослый - 350₽, студент - 200₽, школьник - 150₽. Дети до 7 лет бесплатно.';
        }
        else if (question.includes('экскурс')) {
            answer = 'Есть обзорные, тематические и производственные экскурсии. Запись по тел: +7 (8464) 37-31-07. Группы от 5 человек.';
        }
        else if (question.includes('экспонат') | question.includes('посмотреть')) {
            answer = 'В музее: первая турбина 1947г, исторические документы, макеты оборудования, награды завода.';
        }
        else if (question.includes('время') | question.includes('работает')) {
            answer = 'Музей открыт: вт-пт 10:00-18:00, сб-вс 10:00-17:00. Понедельник - выходной.';
        }
        else if (question.includes('адрес') | question.includes('где')) {
            answer = 'Адрес: Сызрань, ул. Гидротурбинная, 9. Телефон: +7 (8464) 37-31-07. От вокзала автобус №65.';
        }
        else if (question.includes('производств') | question.includes('чем занимается')) {
            answer = 'Завод производит гидротурбины для ГЭС, оборудование для металлургии, краны. Поставляет в 40 стран.';
        }
        else if (question.includes('привет') | question.includes('здравств')) {
            answer = 'Здравствуйте! Чем могу помочь?';
        }
        else {
            answer = 'Спросите про историю Тяжмаша, экскурсии, экспонаты, цены или время работы.';
        }

        setTimeout(() => {
            ws.send(JSON.stringify({
                type: 'message',
                content: answer,
                sender: 'bot'
            }));
        }, 1000);
    });
});

console.log('WebSocket сервер запущен на порту 3107');