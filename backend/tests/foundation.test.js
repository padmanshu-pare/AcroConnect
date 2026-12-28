import assert from "node:assert/strict";
import test from "node:test";

process.env.MONGODB_URI ||= "mongodb://127.0.0.1:27017/acroconnect-test";
process.env.JWT_SECRET ||= "foundation-test-secret";
process.env.NODE_ENV = "test";

test("role and user-status constants are stable", async () => {
  const { ROLES, USER_STATUS } = await import("../src/constants/roles.js");

  assert.deepEqual(Object.values(ROLES), ["student", "faculty", "admin"]);
  assert.deepEqual(
    Object.values(USER_STATUS),
    ["pending", "active", "suspended", "deactivated"]
  );
});

test("health route returns API and database status", async () => {
  const { default: app } = await import("../src/app.js");

  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));

  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.status, "ok");
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test("user model hashes and compares passwords", async () => {
  const { default: User } = await import("../src/models/User.js");
  const passwordHash = await User.hashPassword("Secret123");
  const user = new User({ passwordHash });

  assert.notEqual(passwordHash, "Secret123");
  assert.equal(await user.comparePassword("Secret123"), true);
  assert.equal(await user.comparePassword("Wrong123"), false);
});

test("registration validator accepts and rejects signup payloads", async () => {
  const { registerSchema } = await import("../src/validators/auth.validators.js");

  const valid = registerSchema.safeParse({
    name: "Test Student",
    email: "student@college.edu",
    collegeId: "cse2024001",
    password: "Secret123",
    department: "Computer Science",
    year: 2,
  });

  const invalid = registerSchema.safeParse({
    name: "T",
    email: "invalid",
    collegeId: "bad!",
    password: "weak",
    department: "",
  });

  assert.equal(valid.success, true);
  assert.equal(valid.data.collegeId, "CSE2024001");
  assert.equal(invalid.success, false);
});
