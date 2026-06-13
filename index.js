 

const client = new Client({
    host: '127.0.0.1',
    port: 5433, 
    user: 'postgres',
    password: 'labyt_123',
    database: 'postgres',
});

async function run() {
    try {
        await client.connect();
        console.log("Успешно подключено к PostgreSQL!");

        const sqlQuery = "Select id, name, age FROM users WHERE age > 20 order by age asc LIMIT 5;";
        const result = await client.query(sqlQuery);

        console.log("\n --- Пользователи старше 20 лет ---");

        result.rows.forEach(user => {
            console.log(`ID: ${user.id} | Имя: ${user.name} | Возраст: ${user.age}`);
        });

        const sqlInsert = "insert into users (name, email, age) values ('NodeDeveloper', 'ss@yandex.ru', 21) returning *;";
        const result2 = await client.query(sqlInsert);

        result2.rows.forEach(user => {
            console.log(`Успешно добавлен! ID: ${user.id} | Имя: ${user.name} | Возраст: ${user.age}`);
        });

    } catch (error) {
        console.error("Ошибка при работе с базой данных:", error.message);
    } finally {
        await client.end();
        console.log("\nСоединение с базой данных закрыто.");
    }
}

run();