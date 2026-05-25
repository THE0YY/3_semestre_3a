const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API Barbearia',// Resposta_login
        description: 'Documentação da API do sistema da Barbearia',
        version: '1.0.0'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'localhost' }
    ],
    tags: [  //! ==================  v  TAGS  v  ==================
        { name: 'Usuários', description: 'Operações relacionadas aos usuários' },
        { name: 'Serviços', description: 'Operações relacionadas aos servicos' },
        { name: 'Agendamentos', description: 'Operações relacionadas aos agendamentos' },
        { name: 'Autenticação', description: 'Operações de login' }
    ],
    paths: {
        //! =====================  v  USUARIO  v  =====================
        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar todos os usuários",
                                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Usuarios' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastrar novo usuário',
                description: "Recebe nome, email, senha para cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar todos os dados do usuário',
                description: 'Atualiza todos os dados de um usuário existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Usuario" },
                            example: {
                                nome: "Ricardo Santos",
                                email: "ricardo5@sesisp.com",
                                senha: "senhaAtualizada",
                                tipo: "cliente"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário atualizado com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
            delete: {
                tags: ['Usuários'],
                summary: 'Remover Usuário',
                description: 'Remove usuário existente pelo ID',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário removido com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },
        },
        "/login": {
            post: {
                tags: ['Autenticação'],
                summary: 'Realizar Login',
                description: "Autentica um usuario e retorna id e nome",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    400: { description: "Email e senha são obrigatorios" },
                    401: { description: "Credenciais inválidas" },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        //! =====================  v  SERVIÇO  v  =====================
        "/servicos": {
            get: {
                tags: ["Serviços"],
                summary: "Listar todos os serviços",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Servicos' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Serviços'],
                summary: 'Cadastrar novo serviço',
                description: "Recebe nome, preco, descricao para cadastrar novo serviço",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Servico"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Serviço cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/servicos/{id_servico}": {
            put: {
                tags: ['Serviços'],
                summary: 'Atualizar todos os dados de serviços',
                description: 'Atualiza todos os dados de um serviço existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Servico" },
                            example: {
                                nome: "Barba",
                                preco: 29.90,
                                descricao: "Lobotomia"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Serviço atualizado com sucesso!"
                    },
                    404: {
                        description: "Serviço não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Serviço não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Serviços'],
                summary: 'Remover serviço',
                description: 'Remove serviço existente pelo ID',
                parameters: [
                    {
                        name: "id_servico",
                        in: "path",
                        required: true,
                        description: "ID do serviço a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Serviço removido com sucesso!"
                    },
                    404: {
                        description: "Serviço não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Serviço não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
        },
        //! =====================  v  AGENDAMENTOS  v  =====================
        "/agendamentos": {
            get: {
                tags: ["Agendamentos"],
                summary: "Listar todos os agendamentos",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Agendamentos' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Agendamentos'],
                summary: 'Cadastrar novo agendamento',
                description: "Recebe data_hora, id_usuario, id_servico para cadastrar novo agendamento",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Agendamento"
                            },
                            example: {
                                data_hora: "2026-07-24",
                                status: "confirmado",
                                id_usuario: 1,
                                id_servico: 1
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Agendamento cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/agendamentos/{id_agendamento}": {
            put: {
                tags: ['Agendamentos'],
                summary: 'Atualizar todos os dados do agendamento',
                description: 'Atualiza todos os dados de um agendamento existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_agendamento",
                        in: "path",
                        required: true,
                        description: "ID da agendamento a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Agendamento" },
                            example: {
                                data_hora: "2026-07-24",
                                status: "confirmado",
                                id_usuario: 1,
                                id_servico: 1
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Agendamento atualizado com sucesso!"
                    },
                    404: {
                        description: "Agendamento não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Agendamento não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            },
            delete: {
                tags: ['Agendamentos'],
                summary: 'Remover Agendamento',
                description: 'Remove agendamentos existente pelo ID',
                parameters: [
                    {
                        name: "id_agendamento",
                        in: "path",
                        required: true,
                        description: "ID do agendamento a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Agendamento removido com sucesso!"
                    },
                    404: {
                        description: "Agendamento não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Agendamento não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
    },
    components: {
                securitySchemes:{bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            description: 'Insira o token jwt obtido do login'
        }},
        schemas: {
            //! ===  v  Usuario  v  ===
            Listar_Usuarios: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "el gusto" },
                    email: { type: "string", example: "el.gusto@email.com" },
                    tipo: { type: "string", example: "cliente/barbeiro" }
                }
            },
            Cadastrar_Usuario: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" },
                }
            },
            Atualizar_Usuario: {
                type: 'object',
                required: ["nome", "email", "senha", "tipo"],
                properties: {
                    nome: { type: "string", example: "Nina" },
                    email: { type: "string", example: "nina@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo: { type: "string", example: "usuario/admin" }
                }
            },
            Login_Usuario: {
                type: 'object',
                required: ["email", "senha"],
                properties: {
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Resposta_Login: {
                type: 'object',
                properties: {
                    message: { type: 'string', example: 'Login realizado com sucesso' },
                    usuario: {
                        type: 'object',
                        properties: {
                            id_usuario: { type: "integer", example: 1 },
                            nome: { type: "string", example: "Ricardo" },
                        }
                    }
                }
            },
            //! ===  v  Serviço  v  ===
            Listar_Servicos: {
                type: 'object',
                properties: {
                    id_servico: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Alimentação" },
                    preco: { type: "number", example: 19.90 },
                    descricao: { type: "string", example: "Tipo alimentação" },
                }
            },
            Cadastrar_Servico: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Barba" },
                    preco: { type: "number", example: 19.90 },
                    descricao: { type: "string", example: "Centrifugação" },
                }
            },
            Atualizar_Servico: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Corte" },
                    preco: { type: "number", example: 19.90 },
                    descricao: { type: "string", example: "Fotossintese" },
                }
            },
            //! ===  v  Agendamento  v  ===
            Listar_Agendamentos: {
                type: 'object',
                properties: {
                    id_agendamento: { type: "integer", example: 1 },
                    data_hora: { type: "string", example: "2026-07-24" },
                    status: { type: "string", example: "confirmado" },
                    id_usuario: { type: "number", example: 1 },
                    id_servico: { type: "number", example: 1 }
                }

            },
            Cadastrar_Agendamento: {
                type: 'object',
                properties: {
                    data_hora: { type: "string", example: "2026-07-24" },
                    status: { type: "string", example: "confirmado" },
                    id_usuario: { type: "number", example: 1 },
                    id_servico: { type: "number", example: 1 }
                }
            },
            Atualizar_Agendamento: {
                type: 'object',
                properties: {
                    data_hora: { type: "string", example: "2026-07-24" },
                    status: { type: "string", example: "confirmado" },
                    id_usuario: { type: "number", example: 1 },
                    id_servico: { type: "number", example: 1 }
                }
            }
        }
    }
}

// description com
export default documentacao