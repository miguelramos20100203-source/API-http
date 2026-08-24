import http from 'node:http';

const porta = 3000;

const tarefas = [ 
     {id: 1, titulo: 'lavar loucas'},
     {id: 2, titulo: 'comprar uma rtx 5090'}
];

const server = http.createServer((requisicao, resposta) => {
   resposta.setHeader('Content-Type', 'application/json; charset=utf-8');

  if(requisicao.method == 'GET' && requisicao.url == '/tarefas') {
    resposta.statusCode = 200;
    resposta.end(JSON.stringify({ mensagem: 'Lista de tarefas' }));
  }else if(requisicao.method == 'POST' && requisicao.url == '/tarefas') {
    let BODY = '';
    requisicao.on('data', (chunk) => {
      BODY += chunk.stringify();
    });
    
    requisicao.on('end', () => {{
        try{
          const novaTarefa = JSON.parse(BODY);
          if(!novaTarefa.titulo) {
            resposta.statusCode = 400;
            resposta.end(JSON.stringify({ mensagem: 'O campo titulo é obrigatório'}));
          }
          const tarefacriada = {
            id: tarefas.length + 1,
            titulo: novaTarefa.titulo 
          };
          tarefas.push(tarefacriada);
          resposta.statusCode = 201;
          resposta.end(JSON.stringify({ mensagem: 'Tarefa criada com sucesso' }));
        } catch(error){
          resposta.statusCode = 400;
          resposta.end(JSON.stringify({ error :'Formato JSON invalido'}));

        }



}
else{
  resposta.statusCode = 404;
  resposta.end(JSON.stringify({ error: 'Página não encontrada' }));
});
server.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});