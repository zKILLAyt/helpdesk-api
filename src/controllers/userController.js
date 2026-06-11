const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const connection = require("../database/connection");

async function createUser(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Nome, email e senha sao obrigatorios.",
    });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 8);

    connection.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name.trim(), normalizedEmail, passwordHash],
      (error, results) => {
        if (error) {
          if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              message: "Este email ja esta cadastrado.",
            });
          }

          return res.status(500).json({
            message: "Erro ao cadastrar usuario.",
          });
        }

        return res.status(201).json({
          message: "Usuario cadastrado com sucesso!",
          userId: results.insertId,
        });
      }
    );
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno no servidor.",
    });
  }
}

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email e senha sao obrigatorios.",
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  connection.query(
    "SELECT id, name, email, password FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail],
    async (error, results) => {
      if (error) {
        return res.status(500).json({
          message: "Erro interno no servidor.",
        });
      }

      if (results.length === 0) {
        return res.status(401).json({
          message: "Email ou senha invalidos.",
        });
      }

      const user = results[0];

      try {
        const passwordMatches = await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
          return res.status(401).json({
            message: "Email ou senha invalidos.",
          });
        }

        const token = jwt.sign(
          { sub: String(user.id), email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: "8h" }
        );

        return res.json({
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
        });
      } catch (error) {
        return res.status(500).json({
          message: "Erro interno no servidor.",
        });
      }
    }
  );
}

function profile(req, res) {
  connection.query(
    "SELECT id, name, email FROM users WHERE id = ? LIMIT 1",
    [req.user.id],
    (error, results) => {
      if (error) {
        return res.status(500).json({
          message: "Erro interno no servidor.",
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          message: "Usuario nao encontrado.",
        });
      }

      return res.json({ user: results[0] });
    }
  );
}

module.exports = {
  createUser,
  login,
  profile,
};
