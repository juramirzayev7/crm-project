const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const { User } = require("../models");

const SECRET = process.env.AUTH_SECRET || "oquv-markazi-crm-secret";
const TOKEN_TTL_MS = 1000 * 60 * 60 * 12;

const sign = (value) =>
  crypto.createHmac("sha256", SECRET).update(value).digest("base64url");

const createToken = (user) => {
  const payload = Buffer.from(
    JSON.stringify({ id: user.id, exp: Date.now() + TOKEN_TTL_MS }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
};

const verifyToken = (token) => {
  const [payload, signature] = String(token || "").split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!data.id || !data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
};

const toPublicUser = (user) => ({
  id: user.id,
  name: user.full_name,
  role: user.role,
  email: user.email,
});

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email va parolni kiriting." });
  }

  try {
    const user = await User.findOne({
      where: { email: String(email).trim().toLowerCase() },
    });
    if (!user) {
      return res.status(401).json({ error: "Email yoki parol noto'g'ri." });
    }

    const ok = await bcrypt.compare(String(password), user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: "Email yoki parol noto'g'ri." });
    }

    res
      .status(200)
      .send({ token: createToken(user), user: toPublicUser(user) });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.me = async (req, res) => {
  const token = String(req.headers.authorization || "").replace(
    /^Bearer\s+/i,
    "",
  );
  const data = verifyToken(token);
  if (!data)
    return res.status(401).json({ error: "Sessiya tugagan. Qayta kiring." });

  try {
    const user = await User.findByPk(data.id);
    if (!user)
      return res.status(401).json({ error: "Foydalanuvchi topilmadi." });
    res.status(200).send({ user: toPublicUser(user) });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.seedAdmin = async () => {
  const email = "admin@crm.uz";
  const existing = await User.findOne({ where: { email } });
  if (existing) return;

  const password_hash = await bcrypt.hash("admin123", 10);
  await User.create({
    full_name: "Aziza Karimova",
    role: "Administrator",
    email,
    password_hash,
  });
};
