# Job Tracker — Front-end (ReactJS) 💼

Interface web desenvolvida em **ReactJS (Vite)** para acompanhamento visual de candidaturas a vagas de emprego, integrada via API REST ao back-end em **Java Spring Boot** e banco de dados **MySQL**.

Projeto evoluído de uma versão estática em HTML/CSS/JavaScript para uma arquitetura Full Stack moderna como parte do **Programa Transforma Futuros (Recode)**, promovendo organização na busca por oportunidades e visibilidade para **vagas afirmativas** (ODS 4, 5, 8 e 10 da ONU).

---

## ✨ Funcionalidades

* **Cadastro Completo (CRUD):** Criação, listagem, edição e exclusão de candidaturas persistidas no banco de dados MySQL.
* **Selo de Vagas Afirmativas:** Identificação visual para empresas que possuem programas de diversidade e inclusão.
* **Indicadores Visuais por Status:** Borda lateral colorida dinamicamente conforme o estágio do processo seletivo (*Pendente*, *Aplicada*, *Entrevista*, *Em andamento*, *Recusado* e *Contratado*).
* **Filtro Dinâmico:** Filtragem rápida das candidaturas por status.
* **Feedback Visual e Segurança:** Notificações flutuantes (toasts) para ações concluídas e modal de confirmação antes da exclusão de registros.

---

## 🛠️ Tecnologias Utilizadas

* **ReactJS** (Hooks: `useState`, `useEffect`)
* **Vite**
* **JavaScript (ES6+)** & **Fetch API**
* **CSS3** (Variáveis CSS, Flexbox, Grid e design responsivo)

---

## ▶️ Como Executar Localmente

1. **Certifique-se de que o back-end (`Job-tracker-api`) esteja em execução** na porta `8080` (`http://localhost:8080`).
2. **Clone este repositório e instale as dependências:**
   ```bash
   git clone [https://github.com/andressa-leles/job-tracker-react.git](https://github.com/andressa-leles/job-tracker-react.git)
   cd job-tracker-react
   npm install
   ```
3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
4. Acesse no navegador: `http://localhost:5173`.

---

## 🔗 Repositório Relacionado

* **Back-end (Spring Boot + MySQL):** [Job-tracker-api](https://github.com/andressa-leles/Job-tracker-api)

---

## 👩‍💻 Autora

Desenvolvido por **Andressa Leles**  
[GitHub](https://github.com/andressa-leles)
