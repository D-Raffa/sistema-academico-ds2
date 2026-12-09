// importa a aplicação Express configurada no arquivo app.js; 

import app from "./app.js";

// utiliza a porta definida pelo ambiente ou a porta 3000 durante o desenvolvimento 

const PORTA = Number(process.env.PORT) || 3000;

//permite conexões externas 

const HOST = "0.0.0.0";

//inicia a aplicação Express.
app.listen(PORTA, HOST, () => {
    console.log(
        `Servidor Express disponivel em`+
        `http://localhost:${PORTA}`
    );
});