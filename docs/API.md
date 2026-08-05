# API do Yearbook — Documentação de Endpoints

    Base URL (produção): `https://yearbook-backend.vercel.app`

    ## CORS

    Esta API tem CORS habilitado para qualquer origem. Você pode consumi-la
    de qualquer domínio (localhost, Vercel, etc.) sem configuração adicional
    no cliente.

    ## Convenções

    - Todas as respostas são em JSON
    - Rotas protegidas exigem header `Authorization: Bearer <token>`
    - O campo `senhaHash` nunca é retornado em nenhuma resposta
    - Erros seguem o formato `{ "erro": "mensagem descritiva" }`

  ## Auth

    ### POST /auth/register

    Cria uma nova conta de aluno.

    - **Autenticação:** Não
    - **Body:**

    ```json
    {
      "nome": "Maria Silva",
      "email": "maria@email.com",
      "senhaHash": "minhasenha321",
      "cidade": "Salinas",
    }
    ```

    - **Resposta de sucesso:** `201 Created`

    ```json
    {
      "id": 1,
      "nome": "Maria Silva",
      "email": "maria@email.com",
      "cidade": "Salinas",
      "frase": null,
      "planosFuturos": null,
      "fotoUrl": null,
      "role": "USER",
      "criadoEm": "2026-04-03T10:30:00.000Z"
    }
    ```

    - **Erros:**
      - `400` — Campos obrigatórios ausentes
      - `409` — Email já cadastrado

   ### POST /auth/login
   
    Autentica um aluno e retorna um token JWT.

    - **Autenticação:** Não
    - **Body:**

    ```json
    {
      "email": "maria@email.com",
      "senha": "minhasenha123"
    }
    ```

    - **Resposta de sucesso:** `200 OK`

    ```json
    {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
    ```

    - **Erros:**
      - `401` — Credenciais inválidas (email não existe ou senha incorreta)

    # Documentando /alunos

      ```json
    {
      "nome": "Maria Silva",
      "email": "maria@email.com",
      "senha": "minhasenha123",
      "cidade": "Salinas",
      "frase": "Aqui começa o futuro.",
      "planosFuturos": "Cursar Ciência da Computação na UFMG"
    }
    ```
   ## Alunos

   ### GET /alunos

    Lista todos os alunos

    - **Autenticação:** Não
    - **Body:** Nenhum

    - **Resposta de sucesso:** `200 OK`

    ```json
    {
      "id": 2,
      "nome": "Tereza",
      "email": "tereza@email.com",
      "cidade": "Cristália",
      "frase": null,
      "planosFuturos": null,
      "fotoUrl": null,
      "role": "USER",
      "criadoEm": "2026-04-03T10:30:00.000Z"
    }
    ```

   ### GET /alunos/:id

    Busca um aluno pelo ID

    - **Autenticação:** Não
    - **Body:** Nenhum

    - **Resposta de sucesso:** `200 OK`

    ```json
    {
      "id": 2,
      "nome": "Tereza",
      "email": "tereza@email.com",
      "cidade": "Cristália",
      "frase": null,
      "planosFuturos": null,
      "fotoUrl": null,
      "role": "USER",
      "criadoEm": "2026-04-03T10:30:00.000Z"
    }
    ```

    - **Erros:**
      - `404` — ID não encontrado (ID inexistente)

   ### PUT /alunos/:id

    Atualiza o próprio perfil

    - **Autenticação:** Bearer token
    - **Body:** 

    ```json
    {
      "cidade": "Cristália",
    }
    ```
   - **Resposta de sucesso:** `200 OK`

   ```json
    {
      "nome": "Tereza",
      "email": "tereza@email.com",
      "senha": "minhasenha123",
      "cidade": "Cristália",
      "frase": "Aqui começa o futuro.",
      "planosFuturos": "Cursar Ciência da Computação na UFMG"
    }
    ```

   - **Erros:**
      - `401` — Não logado
      - `403` — Tentando atualizar o perfil de outra pessoa
   
   ### DELETE /alunos/:id

    Remove um aluno

    - **Autenticação:** Bearer token (admin)
    - **Body:** Não

    - **Resposta de sucesso:** `204´

    - **Erros:**
      - `401` — Não logado
      - `403` — Não é admin.

   ## Mensagens

   ### GET /mensagens

    Lista todas as mensagens do mural

    - **Autenticação:** Não
    - **Body:** Nenhum

    - **Resposta de sucesso:** `200 OK`

    ```json
    {
      "id": 2,
      "texto": "Boa tarde!",
      "imagemUrl": null,
      "autorId": 2,
      "criadoEm": "2026-04-03T10:30:00.000Z",
      "autor"{
        "nome": "Tereza",
        "fotoURL": null,
      }
    }
    ```

   ### POST /mensagens

    Cria uma nova mensagem

    - **Autenticação:** Bearer token
    - **Body:** 

    ```json
    {
      "texto": "Salve, turma! Último ano!",
      "autorId": 2,
    }
    ```

    - **Resposta de sucesso:** `201 - Recurso criado`
    ```json
    {
      
      "id": 1,
      "texto": "Salve, turma! Último ano!",
      "imagemUrl": null,
      "autorId": 2,
      "criadoEm": "2026-04-03T10:30:00.000Z"
    }
    ```

    - **Erros:**
      - `400` — Texto ausente
      - `401` — Não logado

   ### DELETE	/mensagens/:id

    Exclui uma mensagem

    - **Autenticação:** Bearer token
    - **Body:** Nenhum

    - **Resposta de sucesso:** `204 - Nenhum conteúdo`

    - **Erros:**
      - `401` — Não logado
      - `403` — Não é o dono ou admin.