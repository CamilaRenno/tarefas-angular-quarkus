# tarefas-angular-quarkus
Sistema de gerenciamento de tarefas simples (to-do list), com backend em Quarkus e frontend em Angular, demonstrando integração fullstack, boas práticas REST e deploy em ambiente cloud.

# Sistema de Tarefas - Angular + Quarkus

Projeto fullstack de gerenciamento de tarefas (to-do list), com **backend em Quarkus** e **frontend em Angular**.

## 🚀 Funcionalidades
- Cadastro, listagem e conclusão de tarefas.
- Integração Angular ↔ Quarkus via REST API.
- Deploy em cloud (Heroku/Render para backend + GitHub Pages para frontend).
- Banco de dados persistente.

## 🛠️ Tecnologias
- Quarkus
- Angular
- PostgreSQL
- PrimeNG

## ▶️ Como rodar
### Backend
```bash
git clone https://github.com/seu-usuario/tarefas-quarkus.git
cd tarefas-quarkus
./mvnw compile quarkus:dev
