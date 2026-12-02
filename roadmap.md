# Lista de presentes
- [x] Catálogo público, seleção múltipla e redirecionamento após confirmação de presença.
- [x] Gestão privada de presentes, categorias e imagens com persistência.
- [x] Pedidos, reservas atômicas e estrutura segura de pagamentos e confirmações (checkout bloqueado antes de reservar enquanto não há provedor).
- [x] Relatórios privados, filtros e exportação CSV.
- [x] Nove testes de regras; cadastro, leitura pública, imagem, seleção, total, acesso privado, CSV e redirecionamento verificados.
- [ ] Ativar pagamentos reais: aguarda conexão e credenciais do provedor.

# Site
- [x] Prévia de compartilhamento com foto do mar, nomes e data do convite, em imagem própria de 1200 × 630.
- [x] Hero com vídeo do mar em loop contínuo no lugar da foto fixa.
- [x] Paginação de 12 presentes, filtros por ambiente e faixa de preço, botão flutuante do carrinho no celular.
- [x] Painel dos noivos em uma única página com abas; senha pedida uma só vez.
- [x] Sessão "Nosso cantinho de presentes" logo abaixo da confirmação, com selo "Um carinho especial" e convite para conhecer o espaço.
- [x] Após confirmar presença, sem redirecionar: mostra mensagem de agradecimento no lugar do formulário, com convite para a lista de presentes.
- [x] Texto de abertura em Montserrat e parágrafos da "Nossa História" justificados com hifenização.
- [x] Responsivo de 320 px a 1920 px, sem rolagem lateral (folga de 6 px no formulário de presença corrigida).
- [x] Fundo da contagem regressiva trocado por foto de areia na beira-mar, com filtro claro e texto em tom escuro.
- [x] Fotos dos dois locais nos cartões de evento (Beach House Beira Mar e Pousada Dunas da Guarda), cada nome com link para o Google em nova aba.- [x] RSVP: redirecionar para página própria de agradecimento (/obrigado-presenca?vai=sim|nao) em vez de mensagem embutida
- [x] Local único no site: todas as referências a "Beach House Beira Mar" viraram "Pousada Dunas da Guarda"; o cartão da cerimônia na Beach ficou comentado em EventDetails.tsx, pronto para voltar se mudarem de ideia.
- [x] Localidade corrigida para Guarda do Embaú, Palhoça (abertura, rodapé e cartão do evento leem de src/lib/wedding.ts).
