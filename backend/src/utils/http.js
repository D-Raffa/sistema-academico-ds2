//cabeçalhos relacionados ao CORS
//front end : http://127.0.0.1:5500
//backend: http://localhost:3000

const cabecalhosCors = {
    "Acces-Control-Allow-Origin": "*",
    "Acces-Control-Allow-Mtethods": "GET, POST, OPTIONS",
    "Acces-Control-Allow-Headers": "Content-Type"
};

//envia uma resposta no formato Json

export function enviarJson(res, status, dados) {
    const textoJson = JSON.stringify(dados, null, 2);

    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        ...cabecalhoCors
    });
    res.end(textoJson);
}

export function enviarSemConteudo(res) {
    res.writeHead(204, cabecalhosCors);

    //finaliza a resposta sem enviar um corpo
    res.end();
}

export function lerCorpoJson(req) {
    return new Promise((resolve, reject) => {
        let corpo = "";
        req.on("data", parte => {
            corpo += parte;
        });
        req.on("end", () => {
            if (corpo.trim() === "") {
                resolve({});
                return;
            }
            try {
                const dados = JSON.parse(corpo);
                resolve(dados);
            } catch (erro) {
                reject(erro);
            }
        });

        req.on("error", erro => {
            reject(erro);
        });

    });
}

